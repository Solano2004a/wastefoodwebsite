"use client"

import { Clock, MapPin, MessageCircle, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface FoodListingCardProps {
  id: string
  name: string
  description: string
  image: string
  price: number
  originalPrice: number
  restaurant: string
  restaurantImage?: string
  distance: string
  availableUntil: string
  quantity: number
  isOwn?: boolean
  onChat?: (id: string) => void
}

export function FoodListingCard({
  id,
  name,
  description,
  image,
  price,
  originalPrice,
  restaurant,
  restaurantImage,
  distance,
  availableUntil,
  quantity,
  isOwn = false,
  onChat,
}: FoodListingCardProps) {
  const discount = Math.round(((originalPrice - price) / originalPrice) * 100)

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="h-48 w-full object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <Badge className="bg-primary text-primary-foreground">
            -{discount}%
          </Badge>
        </div>
        <div className="absolute right-3 top-3">
          <Badge variant="secondary" className="flex items-center gap-1 bg-card/90 text-card-foreground backdrop-blur-sm">
            <Clock className="h-3 w-3" />
            {availableUntil}
          </Badge>
        </div>
        {quantity <= 3 && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="destructive">
              ¡Solo quedan {quantity}!
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <div className="mb-3 flex items-start justify-between">
          <div className="flex-1">
            <h3 className="line-clamp-1 font-semibold text-foreground">{name}</h3>
            <p className="line-clamp-2 text-sm text-muted-foreground">{description}</p>
          </div>
          <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground hover:text-accent">
            <Heart className="h-5 w-5" />
          </Button>
        </div>

        <div className="mb-3 flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={restaurantImage} alt={restaurant} />
            <AvatarFallback className="bg-secondary text-xs text-secondary-foreground">
              {restaurant.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">{restaurant}</span>
          <span className="text-muted-foreground">•</span>
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {distance}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-primary">${price.toFixed(2)}</span>
            <span className="text-sm text-muted-foreground line-through">${originalPrice.toFixed(2)}</span>
          </div>
          {!isOwn && (
            <Button
              size="sm"
              variant="outline"
              className="flex items-center gap-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={() => onChat?.(id)}
            >
              <MessageCircle className="h-4 w-4" />
              Contactar
            </Button>
          )}
          {isOwn && (
            <Badge variant="outline" className="border-accent text-accent-foreground">
              Tu publicación
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
