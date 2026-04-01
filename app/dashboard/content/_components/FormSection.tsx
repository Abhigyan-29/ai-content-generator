"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import { TEMPLATE } from '../../_components/TemplateListSection'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Loader2Icon, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface PROPS {
  selectedTemplate?: TEMPLATE;
  userFormInput: any;
  loading: boolean;
}

function FormSection({ selectedTemplate, userFormInput, loading }: PROPS) {
  const [formData, setFormData] = useState<any>({})

  const handleInputChange = (e: any) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const onSubmit = (e: any) => {
    e.preventDefault()
    userFormInput(formData)
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full"
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        className="p-5 flex flex-col gap-3"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        {/* Icon */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-shadow hover:shadow-lg"
          style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}
        >
          {selectedTemplate?.icon?.startsWith('http') ||
          selectedTemplate?.icon?.endsWith('.png') ||
          selectedTemplate?.icon?.endsWith('.svg') ? (
            <Image src={selectedTemplate.icon} alt="icon" width={22} height={22} className="object-contain" />
          ) : (
            <span className="text-xl">{selectedTemplate?.icon}</span>
          )}
        </motion.div>

        <div>
          {selectedTemplate?.category && (
            <span className="chip mb-1.5 inline-block">{selectedTemplate.category}</span>
          )}
          <h2
            className="font-semibold text-sm leading-snug"
            style={{ color: "var(--foreground)" }}
          >
            {selectedTemplate?.name}
          </h2>
          <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {selectedTemplate?.desc}
          </p>
        </div>
      </div>

      {/* Form */}
      <form className="flex flex-col gap-4 p-5 flex-1" onSubmit={onSubmit}>
        <div className="flex flex-col gap-4">
          {selectedTemplate?.form?.map((item, index) => (
            <motion.div 
              key={item.name || index} 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col gap-1.5"
            >
              <label
                className="text-xs font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                {item.label}
                {item.required && (
                  <span className="ml-0.5" style={{ color: "var(--accent-color)" }}>*</span>
                )}
              </label>
  
              {item.field === 'input' ? (
                <Input
                  id={item.name}
                  name={item.name}
                  required={item.required}
                  onChange={handleInputChange}
                  placeholder={`Enter ${item.label.toLowerCase()}...`}
                  className="input-base h-9 text-xs transition-all hover:border-primary/50 focus:border-primary"
                  style={{
                    background: "var(--surface-raised)",
                    borderRadius: "8px",
                    color: "var(--foreground)",
                    fontSize: "13px",
                  }}
                />
              ) : item.field === 'textarea' ? (
                <Textarea
                  id={item.name}
                  name={item.name}
                  required={item.required}
                  onChange={handleInputChange}
                  placeholder={`Enter ${item.label.toLowerCase()}...`}
                  rows={4}
                  className="input-base text-xs resize-none transition-all hover:border-primary/50 focus:border-primary"
                  style={{
                    background: "var(--surface-raised)",
                    borderRadius: "8px",
                    color: "var(--foreground)",
                    fontSize: "13px",
                  }}
                />
              ) : null}
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className="btn-accent w-full mt-auto flex items-center justify-center gap-2"
          style={{ padding: "10px 16px", fontSize: "13px" }}
        >
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Loader2Icon className="animate-spin w-3.5 h-3.5" />
                <span>Generating…</span>
              </motion.div>
            ) : (
              <motion.div 
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Generate Content</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </form>
    </motion.div>
  )
}

export default FormSection
