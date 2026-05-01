'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff } from 'lucide-react'

interface VoiceControlProps {
  isListening: boolean
  onToggle: () => void
}

export default function VoiceControl({ isListening, onToggle }: VoiceControlProps) {
  return (
    <div className="relative">
      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="absolute inset-0 rounded-full bg-cyan-500/20 blur-xl"
          />
        )}
      </AnimatePresence>
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onToggle}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all relative z-10 ${
          isListening 
            ? 'bg-cyan-500 text-white shadow-cyan-500/40' 
            : 'bg-white/10 backdrop-blur-xl border border-white/10 text-gray-400 hover:text-white'
        }`}
      >
        {isListening ? (
          <div className="relative">
            <Mic size={24} />
            <motion.div 
              animate={{ height: [4, 12, 4] }}
              transition={{ repeat: Infinity, duration: 0.6 }}
              className="absolute -right-4 top-1/2 -translate-y-1/2 w-1 bg-white rounded-full"
            />
            <motion.div 
              animate={{ height: [8, 4, 8] }}
              transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
              className="absolute -right-6 top-1/2 -translate-y-1/2 w-1 bg-white rounded-full"
            />
          </div>
        ) : (
          <MicOff size={24} />
        )}
      </motion.button>
    </div>
  )
}
