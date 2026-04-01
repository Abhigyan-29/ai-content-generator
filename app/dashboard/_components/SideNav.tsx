"use client"
import React from "react"
import Link from "next/link"
import { FileClock, Home, Settings, Zap, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"

interface SideNavProps {
  onClose?: () => void
}

const MenuList: any[] = []

function SideNav({ onClose }: SideNavProps) {
  const path = usePathname()

  return (
    <aside
      className="h-full flex flex-col theme-transition relative"
      style={{
        background: "var(--sidebar)",
        borderRight: "1px solid var(--border)",
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center justify-between px-6 py-5"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <Link href="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ rotate: 180 }}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20"
            style={{ background: "var(--accent-color)" }}
          >
            <Zap className="w-4 h-4" fill="currentColor" />
          </motion.div>
          <span className="font-bold text-base tracking-tight" style={{ color: "var(--foreground)" }}>
            ContentAI
          </span>
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden p-1.5 rounded-lg hover:bg-muted transition-colors"
            style={{ color: "var(--text-tertiary)" }}
          >
            <X className="w-4.5 h-4.5" />
          </button>
        )}
      </div>

      {/* Nav section label */}
      <div className="px-6 pt-7 pb-2">
        <span
          className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-50"
          style={{ color: "var(--text-tertiary)" }}
        >
          Workspace
        </span>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 flex flex-col gap-1.5">
        {MenuList.map((item) => {
          const isActive = path === item.path
          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={onClose}
              className={`relative flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-primary/10 rounded-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className={`w-4.5 h-4.5 flex-shrink-0 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span className="relative z-10 flex-1 leading-none">{item.name}</span>
              {isActive && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]"
                />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div
        className="px-6 py-5"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="flex items-center gap-2 mb-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">System Online</p>
        </div>
        <p className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>
          Powered by Gemini 1.5 Flash
        </p>
      </div>
    </aside>
  )
}

export default SideNav
