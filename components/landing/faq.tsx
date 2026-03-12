import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Hay matrícula?",
    answer:
      "No, en IMPULSE no cobramos matrícula. Solo pagas tu plan mensual desde el primer día, sin cargos ocultos ni sorpresas.",
  },
  {
    question: "¿Puedo entrenar en cualquier sede?",
    answer:
      "Sí, con el plan Smart y Black puedes entrenar en cualquiera de nuestras 10+ sedes en Lima. El plan Básico te da acceso a la sede que elijas al inscribirte.",
  },
  {
    question: "¿Qué incluyen los planes?",
    answer:
      "Todos los planes incluyen acceso ilimitado en horario completo, zona de máquinas, cardio y nuestra app de entrenamiento. Los planes Smart y Black incluyen clases grupales, zona funcional y beneficios adicionales.",
  },
  {
    question: "¿Hay prueba gratis?",
    answer:
      "¡Sí! Ofrecemos un pase de prueba gratuito de 1 día para que conozcas nuestras instalaciones, equipos y clases antes de inscribirte.",
  },
  {
    question: "¿Tienen clases grupales?",
    answer:
      "Sí, ofrecemos más de 100 clases grupales semanales incluyendo spinning, HIIT, yoga, funcional, boxing y más. Las clases están incluidas en los planes Smart y Black.",
  },
  {
    question: "¿Cómo me inscribo?",
    answer:
      "Puedes inscribirte directamente en cualquiera de nuestras sedes o contactarnos por WhatsApp. El proceso es rápido y puedes empezar a entrenar el mismo día.",
  },
  {
    question: "¿Puedo congelar mi membresía?",
    answer:
      "Sí, puedes congelar tu membresía hasta por 30 días al año sin costo adicional. Solo debes solicitarlo en recepción o a través de nuestra app.",
  },
  {
    question: "¿Tienen estacionamiento?",
    answer:
      "La mayoría de nuestras sedes cuentan con estacionamiento. El acceso es gratuito para miembros Black y tiene un costo reducido para otros planes.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-card">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Preguntas Frecuentes
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            ¿Tienes dudas?
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Encuentra respuestas a las preguntas más comunes sobre IMPULSE.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-background border border-border rounded-xl px-6 data-[state=open]:border-primary/50"
            >
              <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-5 text-base font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
