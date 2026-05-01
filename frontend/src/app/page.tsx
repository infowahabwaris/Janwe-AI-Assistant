'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWebSocket } from '@/hooks/useWebSocket'
import { useVoice } from '@/hooks/useVoice'
import ChatInterface from '@/components/ChatInterface'
import VoiceControl from '@/components/VoiceControl'
import Sidebar from '@/components/Sidebar'
import SEOAssistant from '@/components/SEOAssistant'
import TaskDashboard from '@/components/TaskDashboard'
import SettingsPanel from '@/components/SettingsPanel'
import { 
  MessageSquare, 
  Mic, 
  LayoutDashboard, 
  CheckSquare, 
  Search, 
  Settings,
  Activity,
  Cpu
} from 'lucide-react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('chat')
  const { isConnected, isLoading, sendMessage, messages } = useWebSocket('user-123')
  const { isListening, toggleListening, transcript, clearTranscript } = useVoice()
  const prevMessagesLength = useRef(messages.length)

  // Auto-send transcribed text
  useEffect(() => {
    if (transcript) {
      sendMessage({ content: transcript })
      clearTranscript()
    }
  }, [transcript, sendMessage, clearTranscript])

  // Auto-speak new AI responses
  useEffect(() => {
    if (messages.length > prevMessagesLength.current) {
      const lastMessage = messages[messages.length - 1]
      if (lastMessage.role === 'assistant') {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel() // Cancel any ongoing speech
          const utterance = new SpeechSynthesisUtterance(lastMessage.content)
          const voices = window.speechSynthesis.getVoices()
          // Try to find a good English voice
          const preferredVoice = voices.find(v => 
            v.name.includes('Zira') || v.name.includes('Female') || v.name.includes('Google UK English Female')
          )
          if (preferredVoice) utterance.voice = preferredVoice
          utterance.rate = 1.05 // Slightly faster for a pro feel
          window.speechSynthesis.speak(utterance)
        }
      }
      prevMessagesLength.current = messages.length
    }
  }, [messages])
  
  return (
    <main className="flex h-screen overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 bg-black/20 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
              JANWE AI Assistant
            </h1>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs border ${
              isConnected ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
            }`}>
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
              {isConnected ? 'System Online' : 'System Offline'}
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Cpu size={16} className="text-cyan-400" />
              <span>Ollama: Ready</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-purple-400" />
              <span>latency: 12ms</span>
            </div>
          </div>
        </header>

        {/* Dynamic Content Sections */}
        <div className="flex-1 relative overflow-hidden p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {activeTab === 'chat' && <ChatInterface messages={messages} sendMessage={sendMessage} isLoading={isLoading} />}
              {activeTab === 'tasks' && <TaskDashboard />}
              {activeTab === 'seo' && <SEOAssistant />}
              {activeTab === 'settings' && <SettingsPanel />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Global Voice Control Overlay */}
        <div className="fixed bottom-8 right-8 z-50">
          <VoiceControl isListening={isListening} onToggle={toggleListening} />
        </div>
      </div>
    </main>
  )
}
