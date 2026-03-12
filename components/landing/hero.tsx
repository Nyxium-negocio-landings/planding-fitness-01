import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin, Users, Calendar, Award } from "lucide-react"

const trustItems = [
  { icon: MapPin, label: "+10 sedes" },
  { icon: Users, label: "Planes accesibles" },
  { icon: Calendar, label: "Clases grupales" },
  { icon: Award, label: "Coaches certificados" },
]

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-fitness.jpg"
          alt="Persona entrenando en gimnasio premium"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Accent Glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-2 text-sm text-primary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Disponible en Lima
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              Entrena cerca de ti.{" "}
              <span className="text-primary">Transforma tu cuerpo</span> con una
              experiencia fitness moderna.
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-muted-foreground max-w-xl text-pretty">
              Descubre el gimnasio que se adapta a tu estilo de vida. Equipamiento
              de última generación, coaches expertos y una comunidad que te impulsa
              a alcanzar tus metas.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="text-base">
                <Link href="#planes">Ver Planes</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base">
                <Link href="#sedes">Prueba Gratis</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 pt-4">
              {trustItems.map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <item.icon className="h-4 w-4 text-primary" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Card - Visible on larger screens */}
          <div className="hidden lg:flex flex-col items-end gap-6">
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 space-y-4 max-w-xs">
              <div className="text-5xl font-bold text-primary">15K+</div>
              <div className="text-foreground font-medium">Miembros activos</div>
              <div className="text-sm text-muted-foreground">
                Únete a la comunidad fitness más grande de Lima
              </div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 space-y-4 max-w-xs">
              <div className="text-5xl font-bold text-primary">98%</div>
              <div className="text-foreground font-medium">Satisfacción</div>
              <div className="text-sm text-muted-foreground">
                Miembros que recomiendan IMPULSE
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
