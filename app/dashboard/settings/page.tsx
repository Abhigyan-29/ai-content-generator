"use client"
import React from "react"
import Link from "next/link"
import { ArrowLeft, Settings, ShieldCheck, Globe, User } from "lucide-react"
import { motion } from "framer-motion"

function SettingsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="max-w-4xl mx-auto"
    >
      {/* Page header */}
      <div className="flex items-center gap-4 mb-10 px-1">
        <Link href="/dashboard">
          <motion.button 
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            className="btn-ghost flex items-center gap-1.5 text-xs py-2 px-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </motion.button>
        </Link>
        <div className="w-px h-5" style={{ background: "var(--border)" }} />
        <div>
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-60" style={{ color: "var(--accent-color)" }}>
            System
          </p>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
            Preferences
          </h1>
        </div>
      </div>

      {/* Profile summary card */}
      <motion.div
        whileHover={{ y: -2 }}
        className="p-8 md:p-12 flex flex-col items-center justify-center text-center relative overflow-hidden"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "24px",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        
        <div className="relative mb-6">
           <motion.div 
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ type: "spring", delay: 0.2 }}
             className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center shadow-2xl shadow-primary/20"
           >
             <User className="w-12 h-12 text-white" />
           </motion.div>
           <motion.div 
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             transition={{ delay: 0.5 }}
             className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center"
           >
             <Globe className="w-4 h-4 text-primary" />
           </motion.div>
        </div>

        <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Guest Session
        </h2>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-bold uppercase tracking-wider text-primary mb-6">
           <ShieldCheck className="w-3.5 h-3.5" />
           Public Access Enabled
        </div>
        
        <p className="text-sm leading-relaxed max-w-sm opacity-70" style={{ color: "var(--text-secondary)" }}>
          Authentication has been bypassed for this deployment. You have full access to all features. 
          Your generation history is stored privately in your browser's local cache.
        </p>

        <div className="grid grid-cols-2 gap-4 w-full max-w-md mt-10">
           <div className="p-4 rounded-2xl border border-border bg-surface-raised flex flex-col gap-1 items-center">
              <span className="text-lg font-bold">Public</span>
              <span className="text-[10px] uppercase font-bold opacity-50">Identity</span>
           </div>
           <div className="p-4 rounded-2xl border border-border bg-surface-raised flex flex-col gap-1 items-center">
              <span className="text-lg font-bold">Local</span>
              <span className="text-[10px] uppercase font-bold opacity-50">Storage</span>
           </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default SettingsPage
