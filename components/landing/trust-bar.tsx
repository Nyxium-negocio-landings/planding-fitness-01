import { MapPin, CreditCard, Users, Dumbbell, Clock } from "lucide-react"

const benefits = [
  {
    icon: MapPin,
    title: "Sedes estratégicas",
    description: "En los distritos más accesibles de Lima",
  },
  {
    icon: CreditCard,
    title: "Planes flexibles",
    description: "Opciones que se adaptan a tu presupuesto",
  },
  {
    icon: Users,
    title: "Clases grupales",
    description: "Más de 100 clases semanales incluidas",
  },
  {
    icon: Dumbbell,
    title: "Equipamiento moderno",
    description: "Máquinas de última generación",
  },
  {
    icon: Clock,
    title: "Horarios amplios",
    description: "Abiertos de 5am a 11pm todos los días",
  },
]

export function TrustBar() {
  return (
    <section className="relative bg-card border-y border-border py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex flex-col items-center text-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
