"use client"
import { Search } from 'lucide-react'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function SearchSection({ onSearchInput }: any) {
  const [focused, setFocused] = useState(false)

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="aurora-bg rounded-3xl p-8 md:p-12 mb-10 border border-white/5 shadow-2xl relative overflow-hidden group"
    >
      {/* Decorative center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[120px] pointer-events-none" />

      {/* Hero text */}
      <div className="relative z-10 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="w-8 h-[2px] bg-primary rounded-full" />
          <p
            className="text-[10px] font-bold tracking-[0.3em] uppercase"
            style={{ color: "var(--accent-color)" }}
          >
            AI Content Studio
          </p>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-4 bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-transparent"
        >
          What will you create today?
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-base md:text-lg opacity-70 mb-8 max-w-lg leading-relaxed" 
          style={{ color: "var(--text-secondary)" }}
        >
          Choose a toolkit below and let our high-performance AI models do the heavy lifting for you.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            scale: focused ? 1.01 : 1,
          }}
          transition={{ delay: 0.4 }}
          className={`flex items-center gap-4 px-5 py-4 rounded-2xl max-w-xl transition-all duration-500 border ${
            focused 
            ? "bg-background/80 border-primary/50 shadow-[0_0_40px_rgba(99,102,241,0.2)]" 
            : "bg-surface-raised/40 border-white/10 backdrop-blur-md shadow-xl"
          }`}
        >
          <Search className={`w-5 h-5 flex-shrink-0 transition-colors duration-300 ${focused ? 'text-primary' : 'text-muted-foreground'}`} />
          <input
            type="text"
            placeholder="Search templates (e.g. Blog, YouTube, SEO)..."
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => onSearchInput(e.target.value)}
            className="bg-transparent flex-1 outline-none text-base placeholder:text-muted-foreground/40 w-full"
            style={{
              color: "var(--foreground)",
              caretColor: "var(--accent-color)",
            }}
          />
          <AnimatePresence>
            {focused && (
              <motion.div 
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/10"
              >
                <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">Esc</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Floating particles/elements decor */}
      <div className="absolute right-[-5%] top-[10%] w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-colors duration-1000" />
    </motion.div>
  )
}

export default SearchSection
