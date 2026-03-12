import Link from "next/link"
import { Dumbbell, Instagram, Facebook, Youtube, Twitter } from "lucide-react"

const footerLinks = {
  sedes: [
    { label: "San Borja", href: "#sedes" },
    { label: "Miraflores", href: "#sedes" },
    { label: "Surco", href: "#sedes" },
    { label: "Los Olivos", href: "#sedes" },
    { label: "San Miguel", href: "#sedes" },
    { label: "Ate", href: "#sedes" },
  ],
  servicios: [
    { label: "Musculación", href: "#clases" },
    { label: "Clases Grupales", href: "#clases" },
    { label: "Personal Training", href: "#clases" },
    { label: "Nutrición", href: "#clases" },
    { label: "Recovery", href: "#clases" },
  ],
  empresa: [
    { label: "Nosotros", href: "#" },
    { label: "Trabaja con nosotros", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Prensa", href: "#" },
  ],
  legal: [
    { label: "Términos y condiciones", href: "#" },
    { label: "Política de privacidad", href: "#" },
    { label: "Libro de reclamaciones", href: "#" },
  ],
}

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Twitter, href: "#", label: "Twitter" },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="#inicio" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Dumbbell className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">IMPULSE</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              La cadena de gimnasios premium más grande de Lima. Más de 10 sedes
              equipadas con tecnología de punta y coaches certificados.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Sedes</h4>
            <ul className="space-y-3">
              {footerLinks.sedes.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Servicios</h4>
            <ul className="space-y-3">
              {footerLinks.servicios.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} IMPULSE GYM. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span>Lima, Perú</span>
              <span>•</span>
              <a href="tel:+51999999999" className="hover:text-primary transition-colors">
                +51 999 999 999
              </a>
              <span>•</span>
              <a href="mailto:info@impulsegym.pe" className="hover:text-primary transition-colors">
                info@impulsegym.pe
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
