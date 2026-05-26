"use client"

import { useState, useRef } from "react"
import { ImagePlus, X, Clock, Tag, MapPin, Utensils } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface UploadFoodFormProps {
  onPublish?: (data: {
    name: string
    description: string
    price: string
    originalPrice: string
    category: string
    availableUntil: string
    quantity: string
    image: string | null
  }) => void
}

export function UploadFoodForm({ onPublish }: UploadFoodFormProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [originalPrice, setOriginalPrice] = useState("")
  const [category, setCategory] = useState("")
  const [availableUntil, setAvailableUntil] = useState("")
  const [quantity, setQuantity] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onPublish?.({
      name,
      description,
      price,
      originalPrice,
      category,
      availableUntil,
      quantity,
      image: imagePreview,
    })
    // Reset form
    setName("")
    setDescription("")
    setPrice("")
    setOriginalPrice("")
    setCategory("")
    setAvailableUntil("")
    setQuantity("")
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <Card className="border-2 border-dashed border-primary/30 bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Utensils className="h-5 w-5 text-primary" />
          Publicar Nuevo Plato
        </CardTitle>
        <CardDescription>
          Sube un plato que sobró para evitar el desperdicio y ayuda al planeta
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload */}
          <div className="space-y-2">
            <Label className="text-foreground">Foto del Producto *</Label>
            <div className="flex items-start gap-4">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative flex h-40 w-40 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-primary/40 bg-secondary/50 transition-colors hover:border-primary hover:bg-secondary"
              >
                {imagePreview ? (
                  <>
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="h-full w-full rounded-xl object-cover"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        removeImage()
                      }}
                      className="absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-destructive-foreground shadow-md"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <ImagePlus className="h-8 w-8" />
                    <span className="text-xs">Subir imagen</span>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
              <div className="flex-1 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">Consejos para una buena foto:</p>
                <ul className="mt-2 list-inside list-disc space-y-1">
                  <li>Usa buena iluminación natural</li>
                  <li>Muestra el plato desde arriba</li>
                  <li>Incluye el empaque si lo tiene</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Name and Category */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">Nombre del Plato *</Label>
              <Input
                id="name"
                placeholder="Ej: Pasta Alfredo con Pollo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category" className="text-foreground">Categoría</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="plato-principal">Plato Principal</SelectItem>
                  <SelectItem value="entrada">Entrada</SelectItem>
                  <SelectItem value="postre">Postre</SelectItem>
                  <SelectItem value="bebida">Bebida</SelectItem>
                  <SelectItem value="combo">Combo</SelectItem>
                  <SelectItem value="otro">Otro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-foreground">Descripción *</Label>
            <Textarea
              id="description"
              placeholder="Describe tu plato: ingredientes, porciones, información de alérgenos..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              required
            />
          </div>

          {/* Prices */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="originalPrice" className="flex items-center gap-1 text-foreground">
                <Tag className="h-4 w-4" />
                Precio Original
              </Label>
              <Input
                id="originalPrice"
                type="number"
                placeholder="$15.00"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price" className="flex items-center gap-1 text-foreground">
                <Tag className="h-4 w-4 text-primary" />
                Precio Rescate *
              </Label>
              <Input
                id="price"
                type="number"
                placeholder="$8.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="border-primary/50 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-foreground">Cantidad Disponible</Label>
              <Input
                id="quantity"
                type="number"
                placeholder="5"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
          </div>

          {/* Availability */}
          <div className="space-y-2">
            <Label htmlFor="availableUntil" className="flex items-center gap-1 text-foreground">
              <Clock className="h-4 w-4" />
              Disponible Hasta
            </Label>
            <Input
              id="availableUntil"
              type="time"
              value={availableUntil}
              onChange={(e) => setAvailableUntil(e.target.value)}
            />
          </div>

          {/* Location Notice */}
          <div className="flex items-center gap-2 rounded-lg bg-secondary p-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            <span>La ubicación de tu restaurante se usará para mostrar el plato a clientes cercanos</span>
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full" size="lg">
            Publicar Plato
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
