"use client"

import React, { useState, use, useContext } from "react"
import FormSection from "../_components/FormSection"
import OutputSection from "../_components/OutputSection"
import Templates from "@/app/(data)/Templates"
import { TEMPLATE } from "../../_components/TemplateListSection"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { chatSession } from "@/utils/AiModel"
import { db } from "@/utils/db"
import { AIOutput } from "@/utils/schema"
import { useUser } from "@clerk/nextjs"

import { useRouter } from "next/navigation"



interface PROPS {
  params: Promise<{
    "template-slug": string
  }>
}

function CreateNewContent(props: PROPS) {
  // ✅ unwrap params with experimental use()
  const params = use(props.params)

  const [loading, setLoading] = useState(false)
  const [aiOutput, setAiOutput] = useState<string>(' ')

  const { user } = useUser()
const router = useRouter();
  // ✅ find the template
  const selectedTemplate: TEMPLATE | undefined = Templates?.find(
    (item) => item.slug === params["template-slug"]
  )

  // ✅ Generate AI Content
  const GenerateAIContent = async (formData: any) => {
 
    if (!selectedTemplate) {
      console.error("❌ No template found for slug:", params["template-slug"])
      return
    }

    try {
      setLoading(true)

      const SelectedPrompt = selectedTemplate.aiPrompt ?? ""
      const FinalAIPrompt = JSON.stringify(formData) + " ," + SelectedPrompt

      // AI Call
      const result = await chatSession.sendMessage(FinalAIPrompt)
      const aiResp = result.response.text()

      // Save output in state
      setAiOutput(aiResp)

      // Save in DB
      await SaveInDb(JSON.stringify(formData), selectedTemplate.slug, aiResp)
    } catch (err) {
      console.error("❌ Error generating AI content:", err)
    } finally {
      setLoading(false)
    }
  }

  // ✅ Save in DB
  const SaveInDb = async (formData: string, slug: string, aiResp: string) => {
    try {
      if (!slug) {
        console.warn("⚠️ No slug provided, skipping DB insert")
        return
      }

      const result = await db.insert(AIOutput).values({
        formData,
        templateSlug: slug,
        aiResponse: aiResp,
        createdBy: user?.primaryEmailAddress?.emailAddress ?? "anonymous",
        createdAt: new Date() // safer than string
      })

      console.log("✅ DB Insert Success:", result)
    } catch (err) {
      console.error("❌ DB Insert Failed:", err)
      throw err
    }
  }

  return (
    <div className="p-10">
      {/* Back button */}
      <Link href="/dashboard">
        <Button variant="outline" className="flex items-center gap-2">
          <ArrowLeft /> Back
        </Button>
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 py-5">
        {/* Form Section */}
        <FormSection
          selectedTemplate={selectedTemplate}
          userFormInput={(v: any) => GenerateAIContent(v)}
          loading={loading}
        />

        {/* Output Section */}
        <div className="col-span-2">
          <OutputSection aiOutput={aiOutput} />
        </div>
      </div>
    </div>
  )
}

export default CreateNewContent
