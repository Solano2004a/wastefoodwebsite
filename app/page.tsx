"use client";

import { useState } from "react";
import { MessageCircle, Filter, Search } from "lucide-react";
import { Header } from "@/components/header";
import { UploadFoodForm } from "@/components/upload-food-form";
import { FoodListingCard } from "@/components/food-listing-card";
import { ChatPanel } from "@/components/chat-panel";
import { StatsBar } from "@/components/stats-bar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

// Sample data
const sampleListings = [
  {
    id: "1",
    name: "Pasta Alfredo con Pollo",
    description:
      "Deliciosa pasta con salsa cremosa y pechuga de pollo a la parrilla. Porción generosa.",
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop",
    price: 8.5,
    originalPrice: 15.0,
    restaurant: "Restaurante Carmela",
    distance: "0 km",
    availableUntil: "22:00",
    quantity: 3,
    isOwn: true,
  },
  {
    id: "2",
    name: "Sushi Roll Variado",
    description:
      "12 piezas de sushi variado: california, philadelphia y salmón. Incluye salsa de soya.",
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
    price: 12.0,
    originalPrice: 24.0,
    restaurant: "Sushi Express",
    distance: "1.2 km",
    availableUntil: "21:30",
    quantity: 5,
  },
  {
    id: "3",
    name: "Pizza Margarita Grande",
    description:
      "Pizza artesanal con salsa de tomate, mozzarella fresca y albahaca. Masa fina y crujiente.",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    price: 7.0,
    originalPrice: 14.0,
    restaurant: "Pizzería Don Luigi",
    distance: "0.8 km",
    availableUntil: "23:00",
    quantity: 2,
  },
  {
    id: "4",
    name: "Bowl de Poke Salmón",
    description:
      "Arroz con salmón fresco, aguacate, edamame, pepino y salsa teriyaki.",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    price: 9.0,
    originalPrice: 16.0,
    restaurant: "Fresh Bowl",
    distance: "1.5 km",
    availableUntil: "20:00",
    quantity: 4,
  },
  {
    id: "5",
    name: "Hamburguesa Gourmet",
    description:
      "Carne Angus 200g, queso cheddar, bacon, cebolla caramelizada y papas fritas.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    price: 6.5,
    originalPrice: 13.0,
    restaurant: "Burger Lab",
    distance: "2.0 km",
    availableUntil: "22:30",
    quantity: 6,
  },
  {
    id: "6",
    name: "Tacos al Pastor (4 pzas)",
    description:
      "Auténticos tacos mexicanos con carne al pastor, piña, cilantro y cebolla.",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
    price: 5.0,
    originalPrice: 10.0,
    restaurant: "La Taquería",
    distance: "0.5 km",
    availableUntil: "21:00",
    quantity: 8,
  },
];

const sampleConversations = [
  {
    id: "conv1",
    customerName: "María García",
    productName: "Pasta Alfredo con Pollo",
    productImage:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=100&h=100&fit=crop",
    unread: 2,
    messages: [
      {
        id: "msg1",
        sender: "customer" as const,
        message: "¡Hola! ¿El plato todavía está disponible?",
        timestamp: "14:30",
      },
      {
        id: "msg2",
        sender: "provider" as const,
        message: "¡Sí! Nos quedan 3 porciones todavía.",
        timestamp: "14:32",
      },
      {
        id: "msg3",
        sender: "customer" as const,
        message: "Perfecto, ¿puedo pasar en 30 minutos?",
        timestamp: "14:33",
      },
      {
        id: "msg4",
        sender: "customer" as const,
        message: "¿Tienen opciones sin gluten?",
        timestamp: "14:35",
      },
    ],
  },
  {
    id: "conv2",
    customerName: "Carlos Ruiz",
    productName: "Pasta Alfredo con Pollo",
    productImage:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=100&h=100&fit=crop",
    unread: 1,
    messages: [
      {
        id: "msg5",
        sender: "customer" as const,
        message: "Buenas tardes, ¿hacen delivery?",
        timestamp: "15:10",
      },
    ],
  },
  {
    id: "conv3",
    customerName: "Ana López",
    productName: "Pasta Alfredo con Pollo",
    productImage:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=100&h=100&fit=crop",
    unread: 0,
    messages: [
      {
        id: "msg6",
        sender: "customer" as const,
        message: "¡Gracias por la comida! Estaba deliciosa.",
        timestamp: "13:00",
      },
      {
        id: "msg7",
        sender: "provider" as const,
        message:
          "¡Nos alegra mucho! Gracias por ayudar a reducir el desperdicio 🌱",
        timestamp: "13:05",
      },
    ],
  },
];

export default function ProviderDashboard() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [myListings, setMyListings] = useState(
    sampleListings.filter((l) => l.isOwn),
  );

  const totalUnread = sampleConversations.reduce((acc, c) => acc + c.unread, 0);

  const handlePublish = (data: {
    name: string;
    description: string;
    price: string;
    originalPrice: string;
    category: string;
    availableUntil: string;
    quantity: string;
    image: string | null;
  }) => {
    const newListing = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description,
      image:
        data.image ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
      price: parseFloat(data.price) || 0,
      originalPrice:
        parseFloat(data.originalPrice) || parseFloat(data.price) * 1.5,
      restaurant: "Restaurante Carmela",
      distance: "0 km",
      availableUntil: data.availableUntil || "22:00",
      quantity: parseInt(data.quantity) || 1,
      isOwn: true,
    };
    setMyListings([newListing, ...myListings]);
  };

  const otherListings = sampleListings.filter((l) => !l.isOwn);
  const filteredOtherListings = otherListings.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.restaurant.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Stats */}
        <section className="mb-8">
          <StatsBar />
        </section>

        <Tabs defaultValue="publish" className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TabsList className="w-full sm:w-auto">
              <TabsTrigger value="publish" className="flex-1 sm:flex-none">
                Publicar Plato
              </TabsTrigger>
              <TabsTrigger value="my-listings" className="flex-1 sm:flex-none">
                Mis Publicaciones
                {myListings.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {myListings.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="explore" className="flex-1 sm:flex-none">
                Explorar
              </TabsTrigger>
            </TabsList>

            {/* Chat Button */}
            <Button
              onClick={() => setIsChatOpen(true)}
              variant="outline"
              className="relative flex items-center gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Mensajes</span>
              {totalUnread > 0 && (
                <Badge className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent p-0 text-accent-foreground">
                  {totalUnread}
                </Badge>
              )}
            </Button>
          </div>

          {/* Publish Tab */}
          <TabsContent value="publish" className="space-y-6">
            <UploadFoodForm onPublish={handlePublish} />
          </TabsContent>

          {/* My Listings Tab */}
          <TabsContent value="my-listings" className="space-y-6">
            {myListings.length === 0 ? (
              <div className="rounded-xl border-2 border-dashed border-muted p-12 text-center">
                <p className="text-lg font-medium text-foreground">
                  No tienes publicaciones activas
                </p>
                <p className="mt-1 text-muted-foreground">
                  Publica tu primer plato en la pestaña &quot;Publicar
                  Plato&quot;
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {myListings.map((listing) => (
                  <FoodListingCard
                    key={listing.id}
                    {...listing}
                    onChat={() => setIsChatOpen(true)}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Explore Tab */}
          <TabsContent value="explore" className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar platos o restaurantes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filtros
              </Button>
            </div>

            <div>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Otros Platos Disponibles
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredOtherListings.map((listing) => (
                  <FoodListingCard
                    key={listing.id}
                    {...listing}
                    onChat={() => setIsChatOpen(true)}
                  />
                ))}
              </div>
              {filteredOtherListings.length === 0 && (
                <div className="rounded-xl border-2 border-dashed border-muted p-12 text-center">
                  <p className="text-lg font-medium text-foreground">
                    No se encontraron resultados
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    Intenta con otros términos de búsqueda
                  </p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Chat Panel */}
      <ChatPanel
        conversations={sampleConversations}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Floating Chat Button (mobile) */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 md:hidden"
        >
          <MessageCircle className="h-6 w-6" />
          {totalUnread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              {totalUnread}
            </span>
          )}
        </button>
      )}
    </div>
  );
}
