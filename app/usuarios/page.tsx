"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Gift,
  DollarSign,
  Utensils,
  ChevronDown,
  X,
  Store,
  Heart,
  User,
  Leaf,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { UserFoodCard, type FoodItem } from "@/components/user-food-card";
import { FoodDetailModal } from "@/components/food-detail-modal";
import { UserChat } from "@/components/user-chat";

// Datos de ejemplo
const sampleFoods: FoodItem[] = [
  {
    id: "1",
    name: "Pasta Alfredo con Pollo",
    description:
      "Deliciosa pasta con salsa cremosa y trozos de pollo a la parrilla. Preparada hoy, perfecta para la cena.",
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800&auto=format&fit=crop&q=60",
    price: 45,
    originalPrice: 120,
    isDonation: false,
    restaurant: "La Italiana",
    restaurantImage: "",
    restaurantId: "r1",
    distance: "0.5 km",
    availableUntil: "21:00",
    quantity: 3,
    category: "Pastas",
  },
  {
    id: "2",
    name: "Ensalada César Grande",
    description:
      "Ensalada fresca con lechuga romana, crutones, queso parmesano y aderezo césar casero.",
    image:
      "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800&auto=format&fit=crop&q=60",
    price: 0,
    originalPrice: 85,
    isDonation: true,
    restaurant: "Verde Vida",
    restaurantImage: "",
    restaurantId: "r2",
    distance: "1.2 km",
    availableUntil: "19:30",
    quantity: 2,
    category: "Ensaladas",
  },
  {
    id: "3",
    name: "Sushi Variado (12 piezas)",
    description:
      "Selección de rolls de salmón, atún y camarón. Incluye salsa de soya y wasabi.",
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&auto=format&fit=crop&q=60",
    price: 89,
    originalPrice: 180,
    isDonation: false,
    restaurant: "Tokio Express",
    restaurantImage: "",
    restaurantId: "r3",
    distance: "0.8 km",
    availableUntil: "22:00",
    quantity: 5,
    category: "Japonesa",
  },
  {
    id: "4",
    name: "Tacos al Pastor (4 piezas)",
    description:
      "Tacos con carne al pastor, piña, cilantro y cebolla. Tortillas de maíz recién hechas.",
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&auto=format&fit=crop&q=60",
    price: 0,
    originalPrice: 60,
    isDonation: true,
    restaurant: "El Mexicano",
    restaurantImage: "",
    restaurantId: "r4",
    distance: "2.0 km",
    availableUntil: "20:00",
    quantity: 8,
    category: "Mexicana",
  },
  {
    id: "5",
    name: "Pizza Margarita Familiar",
    description:
      "Pizza tradicional italiana con salsa de tomate, mozzarella fresca y albahaca.",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&auto=format&fit=crop&q=60",
    price: 75,
    originalPrice: 180,
    isDonation: false,
    restaurant: "Pizzería Napoli",
    restaurantImage: "",
    restaurantId: "r5",
    distance: "1.5 km",
    availableUntil: "21:30",
    quantity: 2,
    category: "Pizzas",
  },
  {
    id: "6",
    name: "Hamburguesa Clásica con Papas",
    description:
      "Hamburguesa de res con queso cheddar, lechuga, tomate y papas fritas crujientes.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=60",
    price: 55,
    originalPrice: 130,
    isDonation: false,
    restaurant: "Burger House",
    restaurantImage: "",
    restaurantId: "r6",
    distance: "0.3 km",
    availableUntil: "22:30",
    quantity: 4,
    category: "Hamburguesas",
  },
  {
    id: "7",
    name: "Wrap de Pollo con Verduras",
    description:
      "Wrap integral con pollo a la plancha, verduras frescas y salsa de yogurt.",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&auto=format&fit=crop&q=60",
    price: 0,
    originalPrice: 70,
    isDonation: true,
    restaurant: "Healthy Bites",
    restaurantImage: "",
    restaurantId: "r7",
    distance: "1.8 km",
    availableUntil: "18:00",
    quantity: 1,
    category: "Saludable",
  },
  {
    id: "8",
    name: "Tiramisú Casero",
    description:
      "Postre italiano tradicional con capas de bizcocho, café y crema de mascarpone.",
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop&q=60",
    price: 35,
    originalPrice: 80,
    isDonation: false,
    restaurant: "Dolce Vita",
    restaurantImage: "",
    restaurantId: "r8",
    distance: "0.9 km",
    availableUntil: "20:30",
    quantity: 6,
    category: "Postres",
  },
];

const categories = [
  "Todas",
  "Pastas",
  "Ensaladas",
  "Japonesa",
  "Mexicana",
  "Pizzas",
  "Hamburguesas",
  "Saludable",
  "Postres",
];

type PriceFilter = "all" | "donation" | "discounted";

export default function UserPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "Todas",
  ]);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatFood, setChatFood] = useState<FoodItem | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Filtrar comidas
  const filteredFoods = sampleFoods.filter((food) => {
    const matchesSearch =
      food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      food.restaurant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      food.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPrice =
      priceFilter === "all" ||
      (priceFilter === "donation" && food.isDonation) ||
      (priceFilter === "discounted" && !food.isDonation);

    const matchesCategory =
      selectedCategories.includes("Todas") ||
      selectedCategories.includes(food.category);

    return matchesSearch && matchesPrice && matchesCategory;
  });

  const handleSelectFood = (food: FoodItem) => {
    setSelectedFood(food);
    setIsDetailOpen(true);
  };

  const handleContact = (food: FoodItem) => {
    setIsDetailOpen(false);
    setChatFood(food);
    setIsChatOpen(true);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );
  };

  const toggleCategory = (category: string) => {
    if (category === "Todas") {
      setSelectedCategories(["Todas"]);
    } else {
      setSelectedCategories((prev) => {
        const without = prev.filter((c) => c !== "Todas");
        if (prev.includes(category)) {
          const newCategories = without.filter((c) => c !== category);
          return newCategories.length === 0 ? ["Todas"] : newCategories;
        }
        return [...without, category];
      });
    }
  };

  const donationCount = sampleFoods.filter((f) => f.isDonation).length;
  const discountedCount = sampleFoods.filter((f) => !f.isDonation).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/usuarios" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Leaf className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <span className="text-xl font-bold text-foreground">
                  ResQ food
                </span>
                <p className="text-xs text-muted-foreground">
                  Rescata comida, salva el planeta
                </p>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
              <Link
                href="/usuarios"
                className="text-sm font-medium text-primary"
              >
                Explorar
              </Link>
              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                <Heart className="h-4 w-4" />
                Favoritos
                {favorites.length > 0 && (
                  <Badge variant="secondary" className="ml-1">
                    {favorites.length}
                  </Badge>
                )}
              </button>
              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                <User className="h-4 w-4" />
                Mi cuenta
              </button>
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/">
                <Button variant="outline" className="hidden gap-2 sm:flex">
                  <Store className="h-4 w-4" />
                  Soy restaurante
                </Button>
              </Link>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <User className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Mi cuenta</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 flex flex-col gap-4">
                    <Link
                      href="/usuarios"
                      className="flex items-center gap-3 rounded-lg p-3 hover:bg-secondary"
                    >
                      <Search className="h-5 w-5" />
                      Explorar comidas
                    </Link>
                    <button className="flex items-center gap-3 rounded-lg p-3 text-left hover:bg-secondary">
                      <Heart className="h-5 w-5" />
                      Mis favoritos
                      {favorites.length > 0 && (
                        <Badge variant="secondary">{favorites.length}</Badge>
                      )}
                    </button>
                    <Link
                      href="/"
                      className="flex items-center gap-3 rounded-lg p-3 hover:bg-secondary"
                    >
                      <Store className="h-5 w-5" />
                      Registrar mi restaurante
                    </Link>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* Hero Section */}
        <section className="mb-8 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 p-6 sm:p-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">
              Encuentra comida deliciosa a precios increíbles
            </h1>
            <p className="mb-6 text-muted-foreground">
              Ayuda a reducir el desperdicio de alimentos mientras ahorras
              dinero
            </p>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar comidas, restaurantes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 pl-12 pr-4 text-base"
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2"
                  onClick={() => setSearchQuery("")}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Location */}
            <button className="mt-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              <MapPin className="h-4 w-4" />
              Cochabamba, BO
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-6">
          <div className="flex flex-wrap items-center gap-3">
            {/* Price Filter Tabs */}
            <div className="flex rounded-lg border bg-card p-1">
              <button
                onClick={() => setPriceFilter("all")}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors ${
                  priceFilter === "all"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Utensils className="h-4 w-4" />
                Todas ({sampleFoods.length})
              </button>
              <button
                onClick={() => setPriceFilter("donation")}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors ${
                  priceFilter === "donation"
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Gift className="h-4 w-4" />
                Donaciones ({donationCount})
              </button>
              <button
                onClick={() => setPriceFilter("discounted")}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors ${
                  priceFilter === "discounted"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <DollarSign className="h-4 w-4" />
                Con precio ({discountedCount})
              </button>
            </div>

            {/* Category Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  Categorías
                  {!selectedCategories.includes("Todas") && (
                    <Badge variant="secondary">
                      {selectedCategories.length}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>Filtrar por categoría</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {categories.map((category) => (
                  <DropdownMenuCheckboxItem
                    key={category}
                    checked={selectedCategories.includes(category)}
                    onCheckedChange={() => toggleCategory(category)}
                  >
                    {category}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Active Filters */}
            {(!selectedCategories.includes("Todas") || searchQuery) && (
              <div className="flex flex-wrap items-center gap-2">
                {searchQuery && (
                  <Badge variant="secondary" className="gap-1">
                    Búsqueda: {searchQuery}
                    <button onClick={() => setSearchQuery("")}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {!selectedCategories.includes("Todas") &&
                  selectedCategories.map((cat) => (
                    <Badge key={cat} variant="secondary" className="gap-1">
                      {cat}
                      <button onClick={() => toggleCategory(cat)}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                <button
                  className="text-sm text-muted-foreground hover:text-foreground"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategories(["Todas"]);
                    setPriceFilter("all");
                  }}
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Results */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filteredFoods.length}{" "}
              {filteredFoods.length === 1 ? "resultado" : "resultados"}{" "}
              encontrados
            </p>
          </div>

          {filteredFoods.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredFoods.map((food) => (
                <UserFoodCard
                  key={food.id}
                  food={food}
                  onSelect={handleSelectFood}
                  onFavorite={handleToggleFavorite}
                  isFavorite={favorites.includes(food.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed py-16 text-center">
              <Search className="mb-4 h-12 w-12 text-muted-foreground/50" />
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                No encontramos resultados
              </h3>
              <p className="mb-4 max-w-md text-muted-foreground">
                Intenta ajustar los filtros o buscar con otros términos
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategories(["Todas"]);
                  setPriceFilter("all");
                }}
              >
                Limpiar filtros
              </Button>
            </div>
          )}
        </section>

        {/* CTA for Restaurants */}
        <section className="mt-12 rounded-2xl border bg-card p-6 text-center sm:p-8">
          <Store className="mx-auto mb-4 h-12 w-12 text-primary" />
          <h2 className="mb-2 text-xl font-bold text-foreground">
            ¿Tienes un restaurante?
          </h2>
          <p className="mb-4 text-muted-foreground">
            Únete a ResQ food y dale una segunda oportunidad a tus platos
            mientras generas ingresos adicionales
          </p>
          <Link href="/">
            <Button size="lg" className="gap-2">
              <Store className="h-5 w-5" />
              Registrar mi restaurante
            </Button>
          </Link>
        </section>
      </main>

      {/* Food Detail Modal */}
      <FoodDetailModal
        food={selectedFood}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onContact={handleContact}
      />

      {/* Chat */}
      {chatFood && (
        <UserChat
          food={chatFood}
          isOpen={isChatOpen}
          onClose={() => {
            setIsChatOpen(false);
            setChatFood(null);
          }}
        />
      )}
    </div>
  );
}
