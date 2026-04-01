"use client"
import React from 'react'
import { TEMPLATE } from './TemplateListSection'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
}

function TemplateCard(itemData: TEMPLATE) {
  const categoryColors: Record<string, string> = {
    'Blog': 'var(--cat-blog)',
    'Social Media': 'var(--cat-social)',
    'YouTube': 'var(--cat-youtube)',
    'Research': 'var(--cat-research)',
    'SEO': 'var(--cat-seo)',
    'E-commerce': 'var(--cat-ecommerce)',
  }

  const catColor = categoryColors[itemData.category] || 'var(--primary)'

  return (
    <motion.div variants={item} layout>
      <Link href={'/dashboard/content/' + itemData?.slug} className="group block h-full">
        <div
          className="glass-morphism h-full p-5 flex flex-col gap-4 cursor-pointer relative overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
          style={{ borderRadius: "20px" }}
        >
          {/* Animated background glow */}
          <div 
            className="absolute -right-4 -top-4 w-24 h-24 blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-500"
            style={{ background: catColor }}
          />
          
          {/* Icon Container */}
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 relative"
            style={{ 
              background: "rgba(255,255,255,0.03)", 
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "inset 0 0 20px rgba(255,255,255,0.02)"
            }}
          >
            {/* Subtle radial glow behind icon */}
            <div className="absolute inset-0 blur-xl opacity-0 group-hover:opacity-40 transition-opacity" style={{ background: catColor }} />
            
            {itemData.icon?.startsWith('http') || itemData.icon?.endsWith('.png') || itemData.icon?.endsWith('.svg') ? (
              <Image src={itemData.icon} alt={itemData.name} width={26} height={26} className="object-contain relative z-10" />
            ) : (
              <span className="text-2xl leading-none relative z-10">{itemData.icon}</span>
            )}
          </div>
  
          {/* Content Area */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h2
                className="font-bold text-base leading-tight group-hover:text-primary transition-colors duration-300"
                style={{ color: "var(--foreground)" }}
              >
                {itemData.name}
              </h2>
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                <ArrowUpRight
                  className="w-4 h-4"
                  style={{ color: catColor }}
                />
              </div>
            </div>
            <p
              className="text-sm leading-relaxed line-clamp-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
              style={{ color: "var(--text-secondary)" }}
            >
              {itemData.desc}
            </p>
          </div>
  
          {/* Footer with category */}
          <div className="pt-4 mt-auto flex items-center justify-between" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
            <span 
              className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border transition-all duration-300"
              style={{ 
                background: `${catColor}10`, 
                borderColor: `${catColor}30`,
                color: catColor
              }}
            >
              {itemData.category}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default TemplateCard