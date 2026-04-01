"use client"
import React, { useEffect, useRef, useState } from "react"
import "@toast-ui/editor/dist/toastui-editor.css"
import { Editor } from "@toast-ui/react-editor"
import { Check, Copy, Loader2Icon, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface Props {
  aiOutput: string
  loading: boolean
}

function OutputSection({ aiOutput, loading }: Props) {
  const editorRef = useRef<Editor | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (editorRef.current && aiOutput) {
      editorRef.current.getInstance().setMarkdown(aiOutput)
    } else if (editorRef.current && !aiOutput && !loading) {
      editorRef.current.getInstance().setMarkdown(" ")
    }
  }, [aiOutput, loading])

  const handleCopy = () => {
    navigator.clipboard.writeText(aiOutput).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const wordCount = aiOutput.trim().split(/\s+/).filter(Boolean).length

  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      className="overflow-hidden h-full flex flex-col relative"
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-3 relative z-20 bg-card/60 backdrop-blur-md"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="flex items-center gap-2">
          <p className="font-semibold text-sm" style={{ color: "var(--foreground)" }}>
            Output
          </p>
          <AnimatePresence mode="wait">
            {wordCount > 0 && aiOutput.trim() !== "" && (
              <motion.span
                key="word-count"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider"
                style={{
                  background: "var(--accent-subtle)",
                  color: "var(--accent-subtle-fg)",
                  border: "1px solid var(--accent-subtle-fg)",
                  opacity: 0.8
                }}
              >
                {wordCount} words
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-2">
          <AnimatePresence>
            {loading && (
               <motion.div 
                 initial={{ opacity: 0, y: -5 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -5 }}
                 className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium" 
                 style={{ background: 'var(--accent-subtle)', color: 'var(--accent-color)' }}
               >
                  <Loader2Icon className="w-3 h-3 animate-spin" />
                  <span>AI Processing</span>
               </motion.div>
            )}
          </AnimatePresence>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            disabled={!aiOutput || aiOutput.trim() === ""}
            className="btn-ghost flex items-center gap-1.5 text-xs disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              padding: "5px 12px",
              color: copied ? "#22c55e" : "var(--text-secondary)",
              borderColor: copied ? "#22c55e40" : "var(--border)",
            }}
          >
            <AnimatePresence mode="wait">
               {copied ? (
                 <motion.div key="check" initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="flex items-center gap-1.5">
                   <Check className="w-3 h-3" />
                   <span>Copied</span>
                 </motion.div>
               ) : (
                 <motion.div key="copy" initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="flex items-center gap-1.5">
                   <Copy className="w-3 h-3" />
                   <span>Copy</span>
                 </motion.div>
               )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Editor / Loading State */}
      <div className="flex-1 relative z-10">
        <AnimatePresence>
          {loading && !aiOutput && (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 z-20 glass flex flex-col items-center justify-center gap-4 text-center px-6"
             >
                <div className="relative">
                   <motion.div 
                     animate={{ rotate: 360 }}
                     transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                     className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center shadow-lg shadow-primary/25"
                   >
                      <Sparkles className="w-7 h-7 text-white" />
                   </motion.div>
                   <div className="absolute -inset-2 rounded-2xl gradient-bg blur-lg opacity-20 animate-pulse" />
                </div>
                <div>
                   <p className="font-bold text-base mb-1 gradient-text">Crafting your content...</p>
                   <p className="text-xs text-muted-foreground">Intelligence is at work. Just a few seconds.</p>
                </div>
                
                {/* Simulated progress bar */}
                <div className="w-48 h-1 bg-border rounded-full overflow-hidden mt-2">
                   <motion.div 
                     initial={{ width: "0%" }}
                     animate={{ width: "90%" }}
                     transition={{ duration: 8, ease: "easeOut" }}
                     className="h-full gradient-bg"
                   />
                </div>
             </motion.div>
          )}
        </AnimatePresence>
        
        <div className="h-full">
          <Editor
            ref={editorRef}
            initialValue=" "
            initialEditType="wysiwyg"
            height="100%"
            minHeight="500px"
            useCommandShortcut={true}
            theme={typeof window !== 'undefined' && document.body.classList.contains('dark') ? 'dark' : 'light'}
          />
        </div>
      </div>
    </motion.div>
  )
}

export default OutputSection
