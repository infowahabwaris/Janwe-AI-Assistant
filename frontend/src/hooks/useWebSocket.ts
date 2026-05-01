'use client'

import { useState, useEffect, useCallback } from 'react'

export function useWebSocket(initialClientId?: string) {
  const [messages, setMessages] = useState<any[]>([])
  const [isConnected, setIsConnected] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [socket, setSocket] = useState<WebSocket | null>(null)

  useEffect(() => {
    const client_id = initialClientId || Math.random().toString(36).substring(7)
    const ws = new WebSocket(`ws://localhost:8000/ws/${client_id}`)

    ws.onopen = () => {
      console.log('WebSocket Connected')
      setIsConnected(true)
    }

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.type === 'chat_response' || data.type === 'ai') {
        setIsLoading(false)
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: data.content,
          timestamp: new Date().toISOString()
        }])
      }
    }

    ws.onclose = () => {
      console.log('WebSocket Disconnected')
      setIsConnected(false)
    }

    setSocket(ws)

    return () => {
      ws.close()
    }
  }, [])

  const sendMessage = useCallback((message: any) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      setIsLoading(true)
      // Add user message locally
      setMessages(prev => [...prev, {
        role: 'user',
        content: message.content,
        timestamp: new Date().toISOString()
      }])
      
      socket.send(JSON.stringify(message))
    }
  }, [socket])

  return { isConnected, isLoading, sendMessage, messages }
}
