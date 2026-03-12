import Image from "next/image"
import { Trophy, TrendingUp, Users, Zap } from "lucide-react"

const stats = [
  { icon: Trophy, value: "10+", label: "Años de experiencia" },
  { icon: TrendingUp, value: "95%", label: "Logran sus metas" },
  { icon: Users, value: "50+", label: "Coaches expertos" },
  { icon: Zap, value: "500+", label: "Clases mensuales" },
]

export function Lifestyle() {
  return (
    <section className="py-20 lg:py-28 bg-card overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/lifestyle.jpg"
                alt="Comunidad IMPULSE celebrando después del entrenamiento"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-primary text-sm font-semibold tracking-wider uppercase">
                Más que un gimnasio
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
                Transforma tu vida, no solo tu cuerpo
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                En IMPULSE creemos que el fitness va más allá de levantar pesas.
                Se trata de disciplina, energía, bienestar y comunidad. Cada día,
                miles de personas como tú dan un paso más hacia su mejor versión.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Únete a una comunidad que te inspira, coaches que te guían y un
                ambiente diseñado para que alcances resultados reales.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
