import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle } from "lucide-react"

export function FinalCTA() {
  return (
    <section id="contacto" className="py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-primary text-sm font-semibold tracking-wider uppercase">
          Comienza hoy
        </span>
        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
          Tu transformación empieza con un paso
        </h2>
        <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
          Únete a más de 15,000 personas que ya están alcanzando sus metas en IMPULSE.
          Prueba gratis hoy y descubre por qué somos el gimnasio #1 en Lima.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-base gap-2" asChild>
            <Link href="#planes">
              Ver Planes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="text-base gap-2" asChild>
            <a href="https://wa.me/51999999999" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Escríbenos por WhatsApp
            </a>
          </Button>
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          Sin matrícula • Sin compromiso • Cancela cuando quieras
        </p>
      </div>
    </section>
  )
}
