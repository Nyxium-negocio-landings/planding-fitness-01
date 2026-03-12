import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Clock, Dumbbell, Car } from "lucide-react"

const locations = [
  {
    name: "San Borja",
    address: "Av. San Luis 1925",
    image: "/images/gym-san-borja.jpg",
    amenities: ["Zona funcional", "Spinning", "Estacionamiento"],
    schedule: "5:00 AM - 11:00 PM",
  },
  {
    name: "Miraflores",
    address: "Av. Larco 812",
    image: "/images/gym-miraflores.jpg",
    amenities: ["Vista al mar", "Yoga", "Sauna"],
    schedule: "5:00 AM - 11:00 PM",
  },
  {
    name: "Surco",
    address: "Av. Primavera 1430",
    image: "/images/gym-surco.jpg",
    amenities: ["Crossfit", "Boxing", "Cafetería"],
    schedule: "5:00 AM - 11:00 PM",
  },
  {
    name: "Los Olivos",
    address: "Av. Universitaria 5102",
    image: "/images/gym-los-olivos.jpg",
    amenities: ["Zona funcional", "HIIT", "Estacionamiento"],
    schedule: "5:00 AM - 11:00 PM",
  },
  {
    name: "San Miguel",
    address: "Av. La Marina 2100",
    image: "/images/gym-san-miguel.jpg",
    amenities: ["Spinning", "Pilates", "Nutrición"],
    schedule: "5:00 AM - 11:00 PM",
  },
  {
    name: "Ate",
    address: "Av. Nicolás Ayllón 3850",
    image: "/images/gym-ate.jpg",
    amenities: ["Zona funcional", "Personal training", "Lockers"],
    schedule: "5:00 AM - 11:00 PM",
  },
]

export function Locations() {
  return (
    <section id="sedes" className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Nuestras Sedes
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Encuentra tu gimnasio ideal
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            Con más de 10 sedes en Lima, siempre hay un IMPULSE cerca de ti.
            Elige la ubicación que mejor se adapte a tu rutina.
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => (
            <Card
              key={location.name}
              className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={location.image}
                  alt={`Sede ${location.name}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-foreground">{location.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{location.address}</span>
                  </div>
                </div>
              </div>
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>{location.schedule}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {location.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors" asChild>
                  <Link href="#contacto">Ver sede</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
