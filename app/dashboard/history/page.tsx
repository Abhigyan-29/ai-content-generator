"use client"
import React, { useEffect, useState } from "react"
import { Trash2, Upload, Download, Clock, FileText, ChevronRight, Search } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

interface HistoryItem {
  id: string
  title: string
  content: string
  createdAt: string
  templateSlug?: string
}

const STORAGE_KEY = "searchHistory_v2"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
}

function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) setHistory(JSON.parse(raw))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  }, [history])

  const clearHistory = () => {
    if (confirm("Clear all history? This cannot be undone.")) setHistory([])
  }

  const deleteEntry = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id))
  }

  const exportHistory = () => {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `content-ai-history-${new Date().toISOString().split("T")[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const importHistory = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string)
        if (Array.isArray(imported)) {
          setHistory((prev) => {
            const merged = [...prev, ...imported]
            const unique = Array.from(new Map(merged.map((i) => [i.id || Math.random().toString(), i])).values())
            return unique.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          })
        }
      } catch { alert("Failed to parse history file.") }
    }
    reader.readAsText(file)
  }

  const filteredHistory = history.filter(item => 
    item.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.content?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 px-1">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] uppercase mb-2 opacity-60" style={{ color: "var(--accent-color)" }}>
            Vault
          </p>
          <h1 className="text-3xl font-bold tracking-tight mb-2" style={{ color: "var(--foreground)" }}>
            Your Generations
          </h1>
          <p className="text-sm opacity-70" style={{ color: "var(--text-secondary)" }}>
            {history.length} snapshot{history.length !== 1 ? "s" : ""} saved locally in your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={exportHistory} 
            className="btn-ghost flex items-center gap-2 text-xs py-2 px-4"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Data</span>
          </motion.button>

          <label className="cursor-pointer">
            <input type="file" accept=".json" onChange={importHistory} className="hidden" />
            <motion.span 
               whileHover={{ scale: 1.02 }}
               whileTap={{ scale: 0.98 }}
               className="btn-ghost flex items-center gap-2 text-xs cursor-pointer py-2 px-4"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import Snapshot</span>
            </motion.span>
          </label>

          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "rgba(239, 68, 68, 0.1)" }}
            whileTap={{ scale: 0.98 }}
            onClick={clearHistory}
            className="btn-ghost flex items-center gap-2 text-xs py-2 px-4"
            style={{ color: "#ef4444", borderColor: "rgba(239, 68, 68, 0.2)" }}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Purge All</span>
          </motion.button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 px-1 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full max-w-sm">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
           <input 
             type="text" 
             placeholder="Filter generations..."
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full bg-surface-raised border border-border rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:border-primary/50 transition-all font-medium"
           />
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="popLayout">
        {history.length === 0 ? (
          <motion.div 
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center py-32 text-center rounded-2xl border border-dashed border-border/50 bg-muted/20"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-2xl shadow-inner shadow-black/5"
              style={{ background: "var(--surface-raised)", border: "1px solid var(--border)" }}
            >
              📦
            </div>
            <p className="font-bold text-lg mb-1" style={{ color: "var(--foreground)" }}>Archive is empty</p>
            <p className="text-sm opacity-60 max-w-[280px]" style={{ color: "var(--text-tertiary)" }}>
              Generated content will appear here automatically for you to revisit and refine.
            </p>
            <Link href="/dashboard" className="mt-6 btn-accent text-xs py-2 px-6">
              Start Creating
            </Link>
          </motion.div>
        ) : (
          <motion.div 
            key="grid"
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredHistory.map((item) => {
              const words = item.content.trim().split(/\s+/).filter(Boolean).length
              const date = new Date(item.createdAt)
              return (
                <motion.div
                  layout
                  key={item.id}
                  variants={itemVariants}
                  className="card-surface p-5 flex flex-col gap-4 group relative overflow-hidden"
                >
                  <div className="absolute inset-x-0 -top-px h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Title */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: "var(--accent-subtle)", color: "var(--accent-subtle-fg)" }}
                      >
                        <FileText className="w-4 h-4" />
                      </div>
                      <p
                        className="font-bold text-sm leading-snug line-clamp-2 max-w-[200px]"
                        style={{ color: "var(--foreground)" }}
                      >
                        {item.title || "Generated Fragment"}
                      </p>
                    </div>
                    
                    <button
                      onClick={() => deleteEntry(item.id)}
                      className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/10 text-muted-foreground hover:text-red-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
  
                  {/* Preview */}
                  <p
                    className="text-xs leading-relaxed line-clamp-3 opacity-80"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.content}
                  </p>
  
                  {/* Action row */}
                  <div
                    className="flex items-center justify-between pt-4 mt-auto"
                    style={{ borderTop: "1px solid var(--border-subtle)" }}
                  >
                    <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest opacity-50" style={{ color: "var(--text-tertiary)" }}>
                      <span className="flex items-center gap-1.5">
                        <FileText className="w-3 h-3" />{words} words
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        {date.toLocaleDateString()}
                      </span>
                    </div>
                    
                    {item.templateSlug && (
                      <Link href={`/dashboard/content/${item.templateSlug}`} className="text-xs font-bold text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                        Refine <ChevronRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default HistoryPage
