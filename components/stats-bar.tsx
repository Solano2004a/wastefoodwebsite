"use client"

import { TrendingUp, Utensils, DollarSign, Leaf } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface Stat {
  label: string
  value: string
  icon: React.ReactNode
  trend?: string
  trendUp?: boolean
}

export function StatsBar() {
  const stats: Stat[] = [
    {
      label: "Platos Rescatados",
      value: "127",
      icon: <Utensils className="h-5 w-5 text-primary" />,
      trend: "+12 esta semana",
      trendUp: true,
    },
    {
      label: "Ganancias Totales",
      value: "$1,842",
      icon: <DollarSign className="h-5 w-5 text-accent" />,
      trend: "+$234 este mes",
      trendUp: true,
    },
    {
      label: "CO₂ Evitado",
      value: "89 kg",
      icon: <Leaf className="h-5 w-5 text-primary" />,
      trend: "¡Gran impacto!",
      trendUp: true,
    },
    {
      label: "Clientes Satisfechos",
      value: "98%",
      icon: <TrendingUp className="h-5 w-5 text-accent" />,
      trend: "4.9 ★ promedio",
      trendUp: true,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="bg-card">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
              {stat.icon}
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              {stat.trend && (
                <p className={`text-xs ${stat.trendUp ? "text-primary" : "text-destructive"}`}>
                  {stat.trend}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
