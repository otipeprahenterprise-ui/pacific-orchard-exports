import type { Metadata } from "next"
import Image from "next/image"
import { ContactForm } from "@/components/contact-form"
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Us | Eshcol Valley Orchards Exports",
  description: "Get in touch with Eshcol Valley Orchards Exports for wholesale inquiries, pricing requests, and partnership opportunities.",
}

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    details: "info@evoexports.com",
    description: "For general inquiries and documentation",
    href: "mailto:info@evoexports.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    details: "+1 (516) 859-5438",
    description: "Monday to Friday, 9am - 6pm EST",
    href: "tel:+15168595438",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    details: "+1 (516) 859-5438",
    description: "Quick responses for urgent inquiries",
    href: "https://wa.me/15168595438",
  },
  {
    icon: MapPin,
    title: "Office",
    details: "5310 E M Street, Tacoma WA, 98404",
    description: "USA Seattle Headquarters",
    href: null,
  },
]

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background */}
      <section className="relative py-24">
        <div className="absolute inset-0">
          <Image
            src="/images/contact-bg.jpg"
            alt="Fresh apples background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-foreground/90" />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-background">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
              Get In Touch
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-6 leading-tight text-balance">
              Contact Us
            </h1>
            <p className="text-lg text-background/80 leading-relaxed text-pretty">
              Ready to discuss your import requirements? Our team is here to help you navigate the process and provide competitive quotes for premium USA apples.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Contact Information
              </h2>
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-primary hover:underline"
                        >
                          {item.details}
                        </a>
                      ) : (
                        <span className="text-foreground">{item.details}</span>
                      )}
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Business Hours */}
              <div className="mt-10 p-6 bg-muted rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold text-foreground">Business Hours</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="text-foreground">9:00 AM - 6:00 PM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="text-foreground">10:00 AM - 2:00 PM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="text-foreground">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-secondary-foreground mb-2">
                Prefer a Quick Chat?
              </h2>
              <p className="text-secondary-foreground/80">
                Connect with us instantly on WhatsApp for immediate assistance.
              </p>
            </div>
            <a
              href="https://wa.me/15168595438?text=Hello%2C%20I%27m%20interested%20in%20Pacific%20Orchard%20Exports"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-card text-card-foreground px-6 py-3 rounded-lg font-medium hover:bg-card/90 transition-colors"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
