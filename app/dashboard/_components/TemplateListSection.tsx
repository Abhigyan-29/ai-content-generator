"use client"
import React, { useEffect, useState } from "react"
import Templates from "@/app/(data)/Templates"
import TemplateCard from "./TemplateCard"
import { motion, AnimatePresence } from "framer-motion"

export interface TEMPLATE {
  name: string
  desc: string
  icon: string
  category: string
  slug: string
  aiPrompt: string
  form?: FORM[]
}

export interface FORM {
  label: string
  field: string
  name: string
  required?: boolean
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
}

function TemplateListSection({ userSearchInput }: { userSearchInput: string }) {
  const [templateList, setTemplateList] = useState<TEMPLATE[]>(Templates)
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const categories = ["All", "Blog", "Social Media", "YouTube", "Research", "SEO", "E-commerce"]

  useEffect(() => {
    let filtered = Templates
    if (userSearchInput) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(userSearchInput.toLowerCase())
      )
    }
    if (selectedCategory !== "All") {
      filtered = filtered.filter((item) => item.category === selectedCategory)
    }
    setTemplateList(filtered)
  }, [userSearchInput, selectedCategory])

  return (
    <div className="space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2 px-1">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 border ${
              selectedCategory === cat
                ? "bg-primary text-white border-primary shadow-lg shadow-primary/30"
                : "bg-surface-raised/40 text-muted-foreground border-white/5 hover:border-white/20 backdrop-blur-md"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Count row */}
      <div className="flex items-center justify-between px-1">
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">
          Showing {templateList.length} results
          {userSearchInput && (
            <span className="text-primary tracking-normal lowercase ml-1"> for &quot;{userSearchInput}&quot;</span>
          )}
        </p>
      </div>

      <AnimatePresence mode="popLayout">
        {templateList.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-2xl"
              style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}
            >
              🔍
            </div>
            <p className="font-semibold text-sm mb-1" style={{ color: "var(--foreground)" }}>
              No templates found
            </p>
            <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
              Try a different search term.
            </p>
          </motion.div>
        ) : (
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {templateList.map((item: TEMPLATE, index: number) => (
              <TemplateCard key={`${item.slug}-${index}`} {...item} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default TemplateListSection
