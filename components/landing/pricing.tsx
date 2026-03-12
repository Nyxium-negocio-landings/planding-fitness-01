import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Check, Star } from "lucide-react"

const plans = [
  {
    name: "Básico",
    price: "99",
    description: "Ideal para comenzar tu transformación fitness",
    features: [
      "Acceso a 1 sede",
      "Horario completo",
      "Zona de máquinas",
      "Zona de cardio",
      "Lockers básicos",
      "App de entrenamiento",
    ],
    cta: "Comenzar",
    popular: false,
  },
  {
    name: "Smart",
    price: "149",
    description: "El plan más elegido por nuestros miembros",
    features: [
      "Acceso a todas las sedes",
      "Horario completo",
      "Clases grupales ilimitadas",
      "Zona funcional",
      "1 sesión de nutrición/mes",
      "Invitado gratis 2x/mes",
      "App premium",
      "Lockers premium",
    ],
    cta: "Elegir Smart",
    popular: true,
  },
  {
    name: "Black",
    price: "249",
    description: "La experiencia fitness más completa",
    features: [
      "Todo lo de Smart",
      "Personal training 4x/mes",
      "Nutrición personalizada",
      "Acceso a sauna y spa",
      "Toallas premium",
      "Estacionamiento incluido",
      "Invitados ilimitados",
      "Eventos exclusivos",
    ],
    cta: "Ir Black",
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="planes" className="py-20 lg:py-28 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Planes y Precios
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Elige tu plan ideal
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            Planes flexibles sin matrícula. Cancela cuando quieras.
            Todos los planes incluyen acceso ilimitado en el horario completo.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative bg-background border-border overflow-hidden ${
                plan.popular
                  ? "ring-2 ring-primary border-primary scale-[1.02] lg:scale-105"
                  : "hover:border-muted-foreground/30"
              } transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-2 text-sm font-semibold flex items-center justify-center gap-2">
                  <Star className="h-4 w-4 fill-current" />
                  Más elegido
                </div>
              )}
              <CardHeader className={`${plan.popular ? "pt-14" : "pt-6"} pb-4`}>
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-sm text-muted-foreground">S/</span>
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">/mes</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
              </CardHeader>
              <CardContent className="pb-6">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    plan.popular
                      ? ""
                      : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
                  }`}
                  asChild
                >
                  <Link href="#contacto">{plan.cta}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-muted-foreground mt-8">
          * Precios en Soles peruanos. Sin matrícula ni cargos ocultos.
        </p>
      </div>
    </section>
  )
}
