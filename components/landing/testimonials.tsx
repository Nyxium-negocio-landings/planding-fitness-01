import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "María García",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    testimonial:
      "Después de 6 meses en IMPULSE, bajé 15 kilos y me siento con más energía que nunca. Los coaches son increíbles y las instalaciones son de primera.",
    tag: "Bajé 15 kg",
    rating: 5,
  },
  {
    name: "Carlos Mendoza",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    testimonial:
      "Empecé desde cero, sin saber nada de ejercicio. El equipo de IMPULSE me guió paso a paso. Hoy compito en crossfit y estoy en la mejor forma de mi vida.",
    tag: "Empecé desde cero",
    rating: 5,
  },
  {
    name: "Ana Lucía Torres",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    testimonial:
      "Lo que más me gusta es la flexibilidad. Puedo ir a cualquier sede y siempre hay clases disponibles. Mi nivel de energía durante el día mejoró muchísimo.",
    tag: "Mejoré mi energía",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonios" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Testimonios
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Lo que dicen nuestros miembros
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            Miles de personas han transformado sus vidas con IMPULSE.
            Estas son algunas de sus historias.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="bg-card border-border hover:border-primary/30 transition-all duration-300"
            >
              <CardContent className="p-6 space-y-6">
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-primary/30" />

                {/* Rating */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>

                {/* Testimonial */}
                <p className="text-foreground leading-relaxed">
                  &ldquo;{testimonial.testimonial}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.name}
                    </div>
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary mt-1">
                      {testimonial.tag}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
