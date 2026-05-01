'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Globe, TrendingUp, BarChart3, Wand2 } from 'lucide-react'

export default function SEOAssistant() {
  const [url, setUrl] = useState('')
  
  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col gap-2">
          <Globe className="text-cyan-400 mb-2" size={24} />
          <h3 className="font-bold">Domain Authority</h3>
          <p className="text-2xl font-black text-white">78/100</p>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-2">
            <div className="bg-cyan-500 h-full rounded-full w-[78%]" />
          </div>
        </div>
        <div className="glass-card p-6 flex flex-col gap-2">
          <TrendingUp className="text-purple-400 mb-2" size={24} />
          <h3 className="font-bold">Organic Traffic</h3>
          <p className="text-2xl font-black text-white">+24.5%</p>
          <p className="text-[10px] text-emerald-400 uppercase font-bold tracking-wider">↗ Trending Up</p>
        </div>
        <div className="glass-card p-6 flex flex-col gap-2">
          <BarChart3 className="text-blue-400 mb-2" size={24} />
          <h3 className="font-bold">Active Keywords</h3>
          <p className="text-2xl font-black text-white">1,204</p>
          <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Top 10 Rankings</p>
        </div>
      </div>

      <div className="glass-card p-8">
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-xl font-bold mb-2">AI Content Optimizer</h2>
            <p className="text-sm text-gray-400">Analyze your webpage and get real-time AI suggestions for ranking better.</p>
          </div>
          
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter URL to analyze (e.g., https://example.com)"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-6 focus:outline-none focus:border-cyan-500/50 transition-all"
              />
            </div>
            <button className="btn-primary flex items-center gap-2">
              <Wand2 size={18} />
              Analyze
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="font-bold mb-4">Competitor Insights</h3>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[10px] font-bold">C{i}</div>
                  <span className="text-sm font-medium">competitor-{i}.com</span>
                </div>
                <div className="text-xs font-bold text-cyan-400">92% Match</div>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card p-6">
          <h3 className="font-bold mb-4">Suggested Actions</h3>
          <div className="space-y-3">
            <div className="flex gap-3 text-sm text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 shrink-0" />
              <p>Optimize meta descriptions for 12 pages with AI generated snippets.</p>
            </div>
            <div className="flex gap-3 text-sm text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0" />
              <p>Update H1 headers to include "AI Automation" for 15% traffic boost.</p>
            </div>
            <div className="flex gap-3 text-sm text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
              <p>Reduce image sizes by 40% using next/image optimization.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
