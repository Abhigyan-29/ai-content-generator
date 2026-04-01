"use client"
import React from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, Wand2, Shield, Rocket, Smartphone, Cpu, Sun, Moon } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "./_components/ThemeProvider"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: "spring" as const,
      stiffness: 100,
      damping: 20
    } 
  },
}

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme()
  return (
    <div className="min-h-screen theme-transition bg-background text-foreground selection:bg-primary/20">
      {/* Navbar */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 w-full z-50 glass border-b border-border py-4 px-6 md:px-12 flex justify-between items-center h-16"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight gradient-text">ContentAI</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
        </div>
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all btn-ghost hover:shadow-lg border border-border"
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
                  <Sun className="w-4.5 h-4.5 text-muted-foreground" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-4.5 h-4.5 text-muted-foreground" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          <Link href="/dashboard">
            <button className="btn-accent px-6 py-2 shadow-sm flex items-center gap-2 group h-10">
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px]"
          />
          <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] animate-float" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-5xl mx-auto text-center"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-border mb-8">
            <span className="chip flex items-center gap-1 leading-none h-5">
              <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              New feature
            </span>
            <span className="text-[11px] font-medium text-muted-foreground mr-1">Deep Research AI v2.1 Is Now Live</span>
            <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Scale your content <br />
            <span className="gradient-text">with Magic AI</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Generate blog posts, social media captions, SEO tags, and YouTube descriptions in seconds. Powered by Gemini 1.5 Flash.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <button className="btn-accent px-8 py-3 text-base shadow-lg h-12 min-w-[200px]">
                Try Now for Free
              </button>
            </Link>
            <Link href="#features">
              <button className="btn-ghost px-8 py-3 text-base h-12 min-w-[200px]">
                Explore Templates
              </button>
            </Link>
          </motion.div>

          {/* Stat Icons */}
          <motion.div variants={itemVariants} className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 max-w-4xl mx-auto border-t border-border/50 pt-12">
             <div className="flex flex-col items-center">
                <div className="text-3xl font-bold mb-1">100k+</div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Generations</div>
             </div>
             <div className="flex flex-col items-center">
                <div className="text-3xl font-bold mb-1">10+</div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-widest">AI Tools</div>
             </div>
             <div className="flex flex-col items-center">
                <div className="text-3xl font-bold mb-1">99%</div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Uptime</div>
             </div>
             <div className="flex flex-col items-center">
                <div className="text-3xl font-bold mb-1">24/7</div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Support</div>
             </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Bento Grid / Features */}
      <section id="features" className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Precision Engineering for Creators</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm">Everything you need to automate your content workflow without losing your unique voice.</p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Big Feature */}
            <motion.div variants={itemVariants} className="md:col-span-2 card-surface p-8 flex flex-col justify-between min-h-[300px] hover:scale-[1.01] transition-transform">
               <div>
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-6 shadow-md shadow-primary/20">
                     <Wand2 className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">One-Click Generation</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">Just enter your niche and some basic info, and let our AI handle the brainstorming, structure, and writing. Perfect for blogs, videos, and tweets.</p>
               </div>
               <div className="flex items-center gap-4 mt-8 pt-6 border-t border-border/50 overflow-hidden opacity-50 grayscale hover:grayscale-0 transition-all">
                  <Smartphone className="w-5 h-5" />
                  <Smartphone className="w-5 h-5 translate-y-2 opacity-50" />
                  <Smartphone className="w-5 h-5 -translate-y-2" />
               </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div variants={itemVariants} className="card-surface p-8 flex flex-col justify-start hover:scale-[1.02] transition-transform">
               <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-6 text-indigo-500">
                  <Cpu className="w-5 h-5" />
               </div>
               <h3 className="text-lg font-bold mb-3">Gemini 1.5 Flash Power</h3>
               <p className="text-muted-foreground text-xs leading-relaxed">Lightning-fast generation speeds with superior reasoning capabilities compared to standard AI models.</p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div variants={itemVariants} className="card-surface p-8 flex flex-col justify-start hover:scale-[1.02] transition-transform">
               <div className="w-10 h-10 rounded-lg bg-rose-500/10 flex items-center justify-center mb-6 text-rose-500">
                  <Shield className="w-5 h-5" />
               </div>
               <h3 className="text-lg font-bold mb-3">Secure History Vault</h3>
               <p className="text-muted-foreground text-xs leading-relaxed">All your generations are saved automatically. Never lose a great content idea again with our history tracking.</p>
            </motion.div>

            {/* Feature 4 */}
            <motion.div variants={itemVariants} className="md:col-span-2 card-surface p-8 flex flex-col justify-between min-h-[300px] hover:scale-[1.01] transition-transform">
               <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-500 ring-1 ring-emerald-500/20 shadow-inner">
                     <Rocket className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">SEO Optimized Outputs</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">Our prompts are engineered to generate content that ranks. We use natural keyword placement and metadata structure automatically.</p>
               </div>
               <div className="flex justify-end gap-2 mt-8">
                  <div className="h-2 w-32 bg-muted-foreground/10 rounded-full overflow-hidden">
                     <div className="h-full w-4/5 gradient-bg rounded-full" />
                  </div>
                  <div className="h-2 w-16 bg-muted-foreground/10 rounded-full" />
               </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md gradient-bg flex items-center justify-center text-white">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-sm tracking-tight gradient-text">ContentAI</span>
          </div>
          <p className="text-xs text-muted-foreground opacity-70">
            Made By Abhigyan ❤️
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
