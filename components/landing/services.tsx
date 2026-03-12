import { Dumbbell, Flame, Bike, Zap, Leaf, UserCheck, Apple, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Dumbbell,
    title: "Musculación",
    description: "Equipos de última generación para tonificar y ganar masa muscular.",
  },
  {
    icon: Flame,
    title: "Zona Funcional",
    description: "Entrenamientos dinámicos que trabajan todo tu cuerpo.",
  },
  {
    icon: Bike,
    title: "Spinning",
    description: "Clases intensas de ciclismo indoor con música motivadora.",
  },
  {
    icon: Zap,
    title: "HIIT",
    description: "Intervalos de alta intensidad para quemar grasa rápidamente.",
  },
  {
    icon: Leaf,
    title: "Yoga",
    description: "Mejora tu flexibilidad, equilibrio y bienestar mental.",
  },
  {
    icon: UserCheck,
    title: "Personal Training",
    description: "Entrenamiento personalizado con coaches certificados.",
  },
  {
    icon: Apple,
    title: "Nutrición",
    description: "Planes alimenticios diseñados para tus objetivos.",
  },
  {
    icon: Heart,
    title: "Recovery & Wellness",
    description: "Sauna, masajes y técnicas de recuperación muscular.",
  },
]

export function Services() {
  return (
    <section id="clases" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Servicios y Clases
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Todo lo que necesitas para entrenar
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            Desde musculación hasta yoga, ofrecemos una variedad completa de
            servicios para que alcances cualquier objetivo fitness.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group bg-card border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-300 cursor-pointer"
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
