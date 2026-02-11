'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { MessageCircle, X, Send, Minimize2, Phone, Calendar, Clock } from 'lucide-react'

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
  quickReplies?: string[]
}

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm here to help you with any questions about our dental services. How can I assist you today?",
      isBot: true,
      timestamp: new Date(),
      quickReplies: [
        "Book an appointment",
        "Service prices",
        "Office hours",
        "Emergency care"
      ]
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const botResponses: { [key: string]: { text: string; quickReplies?: string[] } } = {
    'book an appointment': {
      text: "I'd be happy to help you book an appointment! You can:\n\n• Call us at (718) 291-0616\n• Use our online booking form\n• Send us a WhatsApp message\n\nWould you like me to connect you with our booking system?",
      quickReplies: ["Online booking", "Call now", "WhatsApp", "Office hours"]
    },
    'service prices': {
      text: "Our dental services vary in price depending on your specific needs. Here are some general ranges:\n\n• Dental Cleaning: $100-200\n• Teeth Whitening: $300-800\n• Dental Implants: $3,000-6,000\n• Root Canal: $800-1,500\n\nWould you like a personalized quote for a specific service?",
      quickReplies: ["Get quote", "Insurance coverage", "Payment plans", "More services"]
    },
    'office hours': {
      text: "Our office hours are:\n\n• Monday-Friday: 9:00 AM - 7:00 PM\n• Saturday: 9:00 AM - 5:00 PM\n• Sunday: Emergency calls only\n\nWe also offer 24/7 emergency care!",
      quickReplies: ["Book appointment", "Emergency care", "Location", "Contact info"]
    },
    'emergency care': {
      text: "We provide 24/7 emergency dental care! For urgent dental issues:\n\n• Call our emergency line: (718) 291-0616\n• Severe pain, trauma, or swelling\n• Same-day appointments available\n\nIs this for a dental emergency?",
      quickReplies: ["Call emergency", "Symptoms checker", "Same-day appointment", "Pain relief tips"]
    },
    'online booking': {
      text: "Great! I can help you get started with online booking. You'll be able to:\n\n• Choose your preferred doctor\n• Select available time slots\n• Specify the type of appointment\n• Add any special requests\n\nShall I open the booking form for you?",
      quickReplies: ["Open booking form", "Choose doctor", "Available times", "Types of appointments"]
    },
    'insurance coverage': {
      text: "We accept most major insurance plans including:\n\n• Delta Dental\n• Cigna\n• Aetna\n• MetLife\n• United Healthcare\n• And many more!\n\nWould you like to verify your specific insurance?",
      quickReplies: ["Verify insurance", "Payment options", "No insurance", "Get quote"]
    }
  }

  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, newMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate bot response
    setTimeout(() => {
      const lowerInput = inputMessage.toLowerCase()
      let botResponse = botResponses[lowerInput] ||
        botResponses[Object.keys(botResponses).find(key =>
          lowerInput.includes(key.toLowerCase())
        ) || '']

      if (!botResponse) {
        botResponse = {
          text: "Thank you for your message! For specific questions or to speak with our staff, please call us at (718) 291-0616 or use one of the quick options below.",
          quickReplies: ["Call office", "Book appointment", "Office hours", "Services"]
        }
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse.text,
        isBot: true,
        timestamp: new Date(),
        quickReplies: botResponse.quickReplies
      }

      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleQuickReply = (reply: string) => {
    setInputMessage(reply)
    setTimeout(() => handleSendMessage(), 100)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-[#42aacc] hover:bg-[#369bb3] text-white rounded-full w-16 h-16 shadow-lg animate-pulse"
        >
          <MessageCircle className="w-8 h-8" />
        </Button>
        {/* Notification Badge */}
        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-bounce">
          1
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`w-80 shadow-2xl border-0 transition-all duration-300 ${
        isMinimized ? 'h-16' : 'h-96'
      }`}>
        {/* Chat Header */}
        <CardHeader className="bg-[#42aacc] text-white p-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-white text-[#42aacc] text-sm font-bold">
                  ID
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-sm">Iqbal Dental Chat</h3>
                <p className="text-xs text-white/80">
                  {isTyping ? 'Typing...' : 'Online now'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20 w-8 h-8"
              >
                <Minimize2 className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 w-8 h-8"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Chat Content */}
        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-80">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-xs ${message.isBot ? 'order-2' : 'order-1'}`}>
                    {message.isBot && (
                      <div className="flex items-center space-x-2 mb-1">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="bg-[#42aacc] text-white text-xs">
                            ID
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-gray-500">Assistant</span>
                      </div>
                    )}
                    <div
                      className={`p-3 rounded-lg text-sm ${
                        message.isBot
                          ? 'bg-gray-100 text-gray-900'
                          : 'bg-[#42aacc] text-white'
                      }`}
                    >
                      <p className="whitespace-pre-line">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.isBot ? 'text-gray-500' : 'text-white/70'
                      }`}>
                        {formatTime(message.timestamp)}
                      </p>
                    </div>

                    {/* Quick Replies */}
                    {message.isBot && message.quickReplies && (
                      <div className="mt-2 space-y-1">
                        {message.quickReplies.map((reply, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuickReply(reply)}
                            className="text-xs border-[#42aacc] text-[#42aacc] hover:bg-[#42aacc] hover:text-white mr-1 mb-1"
                          >
                            {reply}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Buttons */}
            <div className="border-t p-2 bg-gray-50">
              <div className="grid grid-cols-3 gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-xs p-2 h-auto flex flex-col items-center"
                  asChild
                >
                  <a href="tel:7182910616">
                    <Phone className="w-4 h-4 mb-1" />
                    Call
                  </a>
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-xs p-2 h-auto flex flex-col items-center"
                  onClick={() => handleQuickReply('book an appointment')}
                >
                  <Calendar className="w-4 h-4 mb-1" />
                  Book
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-xs p-2 h-auto flex flex-col items-center"
                  onClick={() => handleQuickReply('office hours')}
                >
                  <Clock className="w-4 h-4 mb-1" />
                  Hours
                </Button>
              </div>
            </div>

            {/* Message Input */}
            <div className="border-t p-3 bg-white">
              <div className="flex space-x-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button
                  onClick={handleSendMessage}
                  size="icon"
                  className="bg-[#42aacc] hover:bg-[#369bb3] text-white"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
