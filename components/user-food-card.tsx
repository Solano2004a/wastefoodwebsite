"use client"

import { Clock, MapPin, Heart, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export interface FoodItem {
  id: string
  name: string
  description: string
  image: string
  price: number
  originalPrice: number
  isDonation: boolean
  restaurant: string
  restaurantImage?: string
  restaurantId: string
  distance: string
  availableUntil: string
  quantity: number
  category: string
}

interface UserFoodCardProps {
  food: FoodItem
  onSelect: (food: FoodItem) => void
  onFavorite?: (id: string) => void
  isFavorite?: boolean
}

export function UserFoodCard({
  food,
  onSelect,
  onFavorite,
  isFavorite = false,
}: UserFoodCardProps) {
  const discount = food.originalPrice > 0 
    ? Math.round(((food.originalPrice - food.price) / food.originalPrice) * 100)
    : 100

  return (
    <Card 
      className="group cursor-pointer overflow-hidden transition-all hover:shadow-lg"
      onClick={() => onSelect(food)}
    >
      <div className="relative">
        <img
          src={food.image}
          alt={food.name}
          className="h-48 w-full object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {food.isDonation ? (
            <Badge className="bg-accent text-accent-foreground">
              <Gift className="mr-1 h-3 w-3" />
              Donación
            </Badge>
          ) : (
            <Badge className="bg-primary text-primary-foreground">
              -{discount}%
            </Badge>
          )}
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <Badge variant="secondary" className="flex items-center gap-1 bg-card/90 text-card-foreground backdrop-blur-sm">
            <Clock className="h-3 w-3" />
            {food.availableUntil}
          </Badge>
        </div>
        {food.quantity <= 3 && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="destructive">
              {food.quantity === 1 ? "¡Último disponible!" : `¡Solo quedan ${food.quantity}!`}
            </Badge>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute bottom-3 right-3 h-9 w-9 rounded-full bg-card/90 backdrop-blur-sm ${
            isFavorite ? "text-red-500" : "text-muted-foreground"
          } hover:bg-card hover:text-red-500`}
          onClick={(e) => {
            e.stopPropagation()
            onFavorite?.(food.id)
          }}
        >
          <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
        </Button>
      </div>
      <CardContent className="p-4">
        <div className="mb-2">
          <Badge variant="outline" className="mb-2 text-xs">
            {food.category}
          </Badge>
          <h3 className="line-clamp-1 font-semibold text-foreground">{food.name}</h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">{food.description}</p>
        </div>

        <div className="mb-3 flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={food.restaurantImage} alt={food.restaurant} />
            <AvatarFallback className="bg-secondary text-xs text-secondary-foreground">
              {food.restaurant.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">{food.restaurant}</span>
          <span className="text-muted-foreground">•</span>
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {food.distance}
          </span>
        </div>

        <div className="flex items-center justify-between">
          {food.isDonation ? (
            <span className="text-xl font-bold text-accent-foreground">Gratis</span>
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-primary">${food.price.toFixed(2)}</span>
              <span className="text-sm text-muted-foreground line-through">${food.originalPrice.toFixed(2)}</span>
            </div>
          )}
          <Badge variant="secondary" className="text-xs">
            {food.quantity} disponibles
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
