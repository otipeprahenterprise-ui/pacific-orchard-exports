import type { Metadata } from "next"
import Image from "next/image"
import { Award, Eye, Heart, Shield, MapPin } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | Eshcol Valley Orchards Exports",
  description: "Learn about Eshcol Valley Orchards Exports, a U.S.–Ghana agricultural trade company specializing in premium apple exports from USA to West Africa.",
}

const values = [
  {
    icon: Heart,
    title: "Quality First",
    description: "We source only from certified USA growers who meet our rigorous quality standards.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Clear communication and documentation at every step of the export process.",
  },
  {
    icon: Award,
    title: "Reliability",
    description: "Consistent delivery schedules and product quality you can depend on.",
  },
  {
    icon: Shield,
    title: "Compliance",
    description: "Full adherence to USDA, APHIS, FDA Ghana, and PPRSD regulations.",
  },
]

const locations = [
  "Accra",
  "Tema",
  "Kumasi",
  "Takoradi",
  "Tamale",
  "West African Re-export Hubs",
]

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
                About Us
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
                Who We Are
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6 text-pretty">
                Eshcol Valley Orchards Exports is a U.S.–Ghana agricultural trade company specializing in premium apple exports from USA.
              </p>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                We partner with leading USA growers to supply Ghanaian wholesalers, supermarkets, and hospitality businesses with consistent, high-quality produce. Our deep understanding of both American agriculture and West African markets positions us as the ideal bridge for premium produce trade.
              </p>
            </div>
            <div className="relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/about-team.jpg"
                alt="Eshcol Valley Orchards Exports team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
              Our Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              The principles that guide everything we do at Eshcol Valley Orchards Exports
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-background rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Reach Section */}
      <section className="py-24 bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
              Distribution Network
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4 text-balance">
              Our Reach in Ghana
            </h2>
            <p className="text-background/70 max-w-2xl mx-auto text-pretty">
              We deliver to major commercial centers across Ghana and support re-export to neighboring West African markets.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {locations.map((location) => (
              <div
                key={location}
                className="bg-background/5 rounded-xl p-6 text-center hover:bg-background/10 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/20 text-primary mb-3">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="font-medium text-sm">{location}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
              Building Long-Term Partnerships
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-pretty">
              At Eshcol Valley Orchards Exports, we believe in building lasting relationships with both our suppliers and customers. Our commitment to quality, reliability, and transparent business practices has made us a trusted partner for businesses across Ghana.
            </p>
            <div className="grid sm:grid-cols-3 gap-8">
              <div className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">5+</div>
                <div className="text-sm text-muted-foreground">Premium Apple Varieties</div>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">Cold-Chain Compliance</div>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Customer Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
