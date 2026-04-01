"use client"
import Link from 'next/link'
import { Zap, Moon, Sun } from 'lucide-react'
import { useTheme } from '@/app/_components/ThemeProvider'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

interface HeaderProps {}

const pageTitles: Record<string, string> = {
  '/dashboard': 'Library',
  '/dashboard/history': 'History',
  '/dashboard/settings': 'Preferences',
}

function Header({}: HeaderProps) {
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname()
  
  // Handle content generation page title
  const isContentPage = pathname.startsWith('/dashboard/content/')
  const title = isContentPage ? 'Editor' : (pageTitles[pathname] ?? 'Studio')

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between px-6 md:px-10 h-16 backdrop-blur-xl bg-background/70 border-b border-border theme-transition"
    >
      {/* Left */}
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ rotate: 180 }}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20"
            style={{ background: "var(--accent-color)" }}
          >
            <Zap className="w-4 h-4" fill="currentColor" />
          </motion.div>
          <span className="hidden sm:inline font-bold text-base tracking-tight" style={{ color: "var(--foreground)" }}>
            ContentAI
          </span>
        </Link>

        <div className="w-px h-5 bg-border hidden sm:block" />
        
        <AnimatePresence mode="wait">
          <motion.h1 
            key={pathname}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-bold text-base tracking-tight" 
            style={{ color: "var(--foreground)" }}
          >
            {title}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Theme toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          id="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-all btn-ghost hover:shadow-lg"
          style={{ border: "1px solid var(--border)", padding: 0 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {theme === 'dark' ? (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun className="w-4.5 h-4.5" style={{ color: "var(--text-secondary)" }} />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon className="w-4.5 h-4.5" style={{ color: "var(--text-secondary)" }} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </header>
  )
}

export default Header