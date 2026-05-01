'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, User, Bot, Sparkles, Paperclip, Mic } from 'lucide-react'

interface ChatInterfaceProps {
  messages: any[];
  sendMessage: (msg: any) => void;
  isLoading: boolean;
}

export default function ChatInterface({ messages: externalMessages, sendMessage, isLoading }: ChatInterfaceProps) {
  const messages = externalMessages.length === 0 ? [
    { role: 'assistant', content: 'Greetings. I am JANWE. How can I assist your workflow today?' }
  ] : externalMessages;
  
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  const handleSend = () => {
    if (!input.trim() || isLoading) return
    sendMessage({ content: input })
    setInput('')
  }

  return (
    <div className="flex flex-col h-full glass-card overflow-hidden">
      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
      >
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex max-w-[80%] gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${
                  msg.role === 'user' ? 'bg-cyan-500' : 'bg-white/10 backdrop-blur-md border border-white/10'
                }`}>
                  {msg.role === 'user' ? <User size={20} /> : <Bot size={20} className="text-cyan-400" />}
                </div>
                <div className={`p-4 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-br from-cyan-600 to-blue-700 text-white rounded-tr-none' 
                    : 'bg-white/5 border border-white/10 backdrop-blur-sm rounded-tl-none'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex justify-start"
            >
              <div className="flex max-w-[80%] gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg bg-white/10 backdrop-blur-md border border-white/10">
                  <Bot size={20} className="text-cyan-400 animate-pulse" />
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm rounded-tl-none flex items-center gap-2">
                  <motion.div className="w-2 h-2 bg-cyan-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                  <motion.div className="w-2 h-2 bg-cyan-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                  <motion.div className="w-2 h-2 bg-cyan-400 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="p-6 bg-black/40 border-t border-white/5 backdrop-blur-xl">
        <div className="relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask JANWE anything..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 pl-14 pr-32 focus:outline-none focus:border-cyan-500/50 transition-all text-sm group-hover:bg-white/10"
          />
          <Sparkles className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-400/50 group-focus-within:text-cyan-400 transition-colors" size={20} />
          
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <button className="p-2 hover:bg-white/10 rounded-xl transition-colors text-gray-400 hover:text-white">
              <Paperclip size={18} />
            </button>
            <button 
              onClick={handleSend}
              className="p-3 bg-cyan-500 hover:bg-cyan-400 rounded-xl transition-all shadow-lg shadow-cyan-500/20 active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
