"use client"

import React, { useState, use } from "react"
import FormSection from "../_components/FormSection"
import dynamic from "next/dynamic"
const OutputSection = dynamic(() => import("../_components/OutputSection"), {
  ssr: false,
})
import Templates from "@/app/(data)/Templates"
import { TEMPLATE } from "../../_components/TemplateListSection"
import { ArrowLeft, AlertCircle, X } from "lucide-react"
import Link from "next/link"
import { chatSession } from "@/utils/AiModel"
import { saveAIOutput } from "@/app/actions/saveOutput"

interface PROPS {
  params: Promise<{ "template-slug": string }>
}

import { motion } from "framer-motion"

function CreateNewContent(props: PROPS) {
  const params = use(props.params)
  const [loading, setLoading] = useState(false)
  const [aiOutput, setAiOutput] = useState<string>("")
  const [error, setError] = useState<string | null>(null)

  const selectedTemplate: TEMPLATE | undefined = Templates?.find(
    (item) => item.slug === params["template-slug"]
  )

  const GenerateAIContent = async (formData: any) => {
    if (!selectedTemplate) return

    setError(null)
    setAiOutput("") // Clear previous output for a cleaner feedback loop
    setLoading(true)

    try {
      const FinalAIPrompt =
        JSON.stringify(formData) + " ," + (selectedTemplate.aiPrompt ?? "")

      const result = await chatSession.sendMessage(FinalAIPrompt)
      const aiResp = result.response.text()
      setAiOutput(aiResp)

      // Save via server action (non-blocking — won't break generation if it fails)
      saveAIOutput({
        formData: JSON.stringify(formData),
        templateSlug: selectedTemplate.slug,
        aiResponse: aiResp,
        createdBy: "guest",
      }).catch(console.error)
    } catch (err: any) {
      console.error("Generation error:", err)
      const msg =
        err?.message?.includes("API_KEY")
          ? "Gemini API key is missing or invalid. Please check your .env.local file."
          : err?.message?.includes("quota")
          ? "Gemini API quota exceeded. Try again later."
          : "Failed to generate content. Please check your API key and try again."
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-3 mb-6 px-1">
        <Link href="/dashboard">
          <button className="btn-ghost flex items-center gap-1.5 text-xs transition-transform active:scale-95">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>
        </Link>
        <div className="w-px h-4" style={{ background: "var(--border)" }} />
        <div>
          <p className="text-[11px]" style={{ color: "var(--text-tertiary)" }}>
            {selectedTemplate?.category ?? "Templates"}
          </p>
          <p className="text-sm font-semibold leading-tight" style={{ color: "var(--foreground)" }}>
            {selectedTemplate?.name ?? "Content Generator"}
          </p>
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-start gap-3 p-4 rounded-xl mb-4"
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.25)",
          }}
        >
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#ef4444" }} />
          <p className="text-sm flex-1" style={{ color: "#ef4444" }}>{error}</p>
          <button
            onClick={() => setError(null)}
            style={{ color: "#ef4444", opacity: 0.6 }}
            className="hover:opacity-100 transition-opacity"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="md:col-span-1">
          <FormSection
            selectedTemplate={selectedTemplate}
            userFormInput={(v: any) => GenerateAIContent(v)}
            loading={loading}
          />
        </div>
        <div className="md:col-span-2 min-h-[500px]">
          <OutputSection aiOutput={aiOutput} loading={loading} />
        </div>
      </div>
    </motion.div>
  )
}

export default CreateNewContent
