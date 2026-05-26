"use client"

import { useState } from "react"
import { X, Send, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { FoodItem } from "./user-food-card"

interface ChatMessage {
  id: string
  sender: "user" | "restaurant"
  message: string
  timestamp: string
}

interface UserChatProps {
  food: FoodItem
  isOpen: boolean
  onClose: () => void
}

export function UserChat({ food, isOpen, onClose }: UserChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "restaurant",
      message: `¡Hola! Gracias por tu interés en "${food.name}". ¿En qué puedo ayudarte?`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ])
  const [newMessage, setNewMessage] = useState("")

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      message: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages((prev) => [...prev, userMsg])
    setNewMessage("")

    // Simular respuesta del restaurante
    setTimeout(() => {
      const restaurantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "restaurant",
        message: "¡Perfecto! El plato está disponible. ¿A qué hora pasarías a recogerlo?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, restaurantMsg])
    }, 1000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background md:inset-auto md:bottom-4 md:right-4 md:h-[600px] md:w-[400px] md:rounded-2xl md:border md:shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 border-b bg-primary p-4 text-primary-foreground md:rounded-t-2xl">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
          onClick={onClose}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Avatar className="h-10 w-10">
          <AvatarImage src={food.restaurantImage} alt={food.restaurant} />
          <AvatarFallback className="bg-primary-foreground text-primary">
            {food.restaurant.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h3 className="font-semibold">{food.restaurant}</h3>
          <p className="text-xs text-primary-foreground/80">Generalmente responde en minutos</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20 md:hidden"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Product Reference */}
      <div className="flex items-center gap-3 border-b bg-muted/50 p-3">
        <img
          src={food.image}
          alt={food.name}
          className="h-12 w-12 rounded-lg object-cover"
        />
        <div className="flex-1 overflow-hidden">
          <p className="truncate text-sm font-medium text-foreground">{food.name}</p>
          <p className="text-sm text-primary">
            {food.isDonation ? "Gratis (Donación)" : `$${food.price.toFixed(2)}`}
          </p>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.sender === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                <p className="text-sm">{msg.message}</p>
                <p
                  className={`mt-1 text-xs ${
                    msg.sender === "user"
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

      {/* Quick Replies */}
      <div className="border-t bg-muted/30 p-3">
        <div className="mb-3 flex flex-wrap gap-2">
          {["¿Está disponible?", "¿Hasta qué hora puedo recogerlo?", "¿Tienen más?"].map((reply) => (
            <button
              key={reply}
              onClick={() => setNewMessage(reply)}
              className="rounded-full border bg-card px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-secondary"
            >
              {reply}
            </button>
          ))}
        </div>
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
  )
}
