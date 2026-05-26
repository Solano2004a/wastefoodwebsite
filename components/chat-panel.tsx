"use client"

import { useState } from "react"
import { X, Send, ChevronDown, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

interface ChatMessage {
  id: string
  sender: "customer" | "provider"
  message: string
  timestamp: string
}

interface ChatConversation {
  id: string
  customerName: string
  customerImage?: string
  productName: string
  productImage: string
  messages: ChatMessage[]
  unread: number
}

interface ChatPanelProps {
  conversations: ChatConversation[]
  isOpen: boolean
  onClose: () => void
}

export function ChatPanel({ conversations, isOpen, onClose }: ChatPanelProps) {
  const [activeChat, setActiveChat] = useState<string | null>(
    conversations[0]?.id || null
  )
  const [newMessage, setNewMessage] = useState("")
  const [localConversations, setLocalConversations] = useState(conversations)

  const activeConversation = localConversations.find((c) => c.id === activeChat)

  const handleSendMessage = () => {
    if (!newMessage.trim() || !activeChat) return

    const updatedConversations = localConversations.map((conv) => {
      if (conv.id === activeChat) {
        return {
          ...conv,
          messages: [
            ...conv.messages,
            {
              id: Date.now().toString(),
              sender: "provider" as const,
              message: newMessage,
              timestamp: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
          ],
        }
      }
      return conv
    })

    setLocalConversations(updatedConversations)
    setNewMessage("")
  }

  if (!isOpen) return null

  return (
    <div className="fixed bottom-0 right-4 z-50 flex h-[500px] w-[380px] flex-col overflow-hidden rounded-t-2xl border bg-card shadow-2xl md:right-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b bg-primary px-4 py-3 text-primary-foreground">
        <div className="flex items-center gap-2">
          <span className="font-semibold">Mensajes</span>
          <Badge variant="secondary" className="bg-accent text-accent-foreground">
            {localConversations.reduce((acc, c) => acc + c.unread, 0)}
          </Badge>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
            onClick={onClose}
          >
            <ChevronDown className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Conversation List */}
        <div className="w-24 shrink-0 border-r bg-secondary/30">
          <ScrollArea className="h-full">
            {localConversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setActiveChat(conv.id)}
                className={`relative flex w-full flex-col items-center gap-1 border-b p-3 transition-colors hover:bg-secondary ${
                  activeChat === conv.id ? "bg-secondary" : ""
                }`}
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src={conv.customerImage} />
                  <AvatarFallback className="bg-primary text-xs text-primary-foreground">
                    {conv.customerName.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="line-clamp-1 text-xs text-foreground">
                  {conv.customerName.split(" ")[0]}
                </span>
                {conv.unread > 0 && (
                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-medium text-accent-foreground">
                    {conv.unread}
                  </span>
                )}
              </button>
            ))}
          </ScrollArea>
        </div>

        {/* Chat Area */}
        {activeConversation ? (
          <div className="flex flex-1 flex-col">
            {/* Product Info */}
            <div className="flex items-center gap-3 border-b bg-muted/50 p-3">
              <img
                src={activeConversation.productImage}
                alt={activeConversation.productName}
                className="h-10 w-10 rounded-lg object-cover"
              />
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-sm font-medium text-foreground">
                  {activeConversation.productName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {activeConversation.customerName}
                </p>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-3">
              <div className="space-y-3">
                {activeConversation.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.sender === "provider" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                        msg.sender === "provider"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <p
                        className={`mt-1 text-xs ${
                          msg.sender === "provider"
                            ? "text-primary-foreground/70"
                            : "text-muted-foreground"
                        }`}
                      >
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="border-t p-3">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Escribe un mensaje..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSendMessage()
                  }}
                  className="flex-1"
                />
                <Button
                  size="icon"
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center text-muted-foreground">
            <div className="text-center">
              <User className="mx-auto h-10 w-10" />
              <p className="mt-2 text-sm">Selecciona una conversación</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
