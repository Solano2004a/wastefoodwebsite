"use client"

import { X, Clock, MapPin, MessageCircle, Gift, Star, Phone, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import type { FoodItem } from "./user-food-card"

interface FoodDetailModalProps {
  food: FoodItem | null
  isOpen: boolean
  onClose: () => void
  onContact: (food: FoodItem) => void
}

export function FoodDetailModal({ food, isOpen, onClose, onContact }: FoodDetailModalProps) {
  if (!isOpen || !food) return null

  const discount = food.originalPrice > 0 
    ? Math.round(((food.originalPrice - food.price) / food.originalPrice) * 100)
    : 100

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-card shadow-2xl">
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4 z-10 h-10 w-10 rounded-full bg-card/90 backdrop-blur-sm"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>

        <div className="max-h-[90vh] overflow-y-auto">
          {/* Image */}
          <div className="relative h-64 sm:h-80">
            <img
              src={food.image}
              alt={food.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute left-4 top-4 flex gap-2">
              {food.isDonation ? (
                <Badge className="bg-accent text-accent-foreground">
                  <Gift className="mr-1 h-3 w-3" />
                  Donación
                </Badge>
              ) : (
                <Badge className="bg-primary text-primary-foreground">
                  -{discount}% de descuento
                </Badge>
              )}
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <Badge variant="secondary" className="mb-2">
                {food.category}
              </Badge>
              <h2 className="text-2xl font-bold text-white">{food.name}</h2>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Price Section */}
            <div className="mb-6 flex items-center justify-between">
              {food.isDonation ? (
                <div>
                  <span className="text-3xl font-bold text-accent-foreground">Gratis</span>
                  <p className="text-sm text-muted-foreground">Este plato es una donación</p>
                </div>
              ) : (
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-primary">${food.price.toFixed(2)}</span>
                    <span className="text-lg text-muted-foreground line-through">${food.originalPrice.toFixed(2)}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Ahorras ${(food.originalPrice - food.price).toFixed(2)}</p>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Info Pills */}
            <div className="mb-6 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm text-secondary-foreground">
                <Clock className="h-4 w-4" />
                Disponible hasta {food.availableUntil}
              </div>
              <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm text-secondary-foreground">
                <MapPin className="h-4 w-4" />
                A {food.distance}
              </div>
              <div className="rounded-full bg-secondary px-4 py-2 text-sm text-secondary-foreground">
                {food.quantity} {food.quantity === 1 ? "unidad disponible" : "unidades disponibles"}
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="mb-2 font-semibold text-foreground">Descripción</h3>
              <p className="text-muted-foreground">{food.description}</p>
            </div>

            <Separator className="my-6" />

            {/* Restaurant Info */}
            <div className="mb-6">
              <h3 className="mb-4 font-semibold text-foreground">Información del restaurante</h3>
              <div className="flex items-center gap-4 rounded-xl bg-secondary/50 p-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={food.restaurantImage} alt={food.restaurant} />
                  <AvatarFallback className="bg-primary text-lg text-primary-foreground">
                    {food.restaurant.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{food.restaurant}</h4>
                  <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span>4.8</span>
                    <span className="mx-1">•</span>
                    <span>120 platos rescatados</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    <MapPin className="mr-1 inline h-3 w-3" />
                    {food.distance} de distancia
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                className="flex-1 gap-2"
                size="lg"
                onClick={() => onContact(food)}
              >
                <MessageCircle className="h-5 w-5" />
                Contactar al restaurante
              </Button>
              <Button variant="outline" size="lg" className="gap-2">
                <Phone className="h-5 w-5" />
                Llamar
              </Button>
            </div>

            {/* Disclaimer */}
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Al contactar, aceptas recoger el pedido en el horario indicado. 
              Ayudas a reducir el desperdicio de alimentos.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
