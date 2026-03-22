import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, ClipboardCheck, FileText, Thermometer, Ship, FileSearch, Truck } from "lucide-react"

export const metadata: Metadata = {
  title: "Export Process | Eshcol Valley Orchards Exports",
  description: "Learn about our comprehensive export process from sourcing premium USA apples to final delivery in Ghana with full cold-chain compliance.",
}

const steps = [
  {
    number: 1,
    icon: Leaf,
    title: "Sourcing",
    description: "We purchase directly from certified USA growers who meet our stringent quality and safety standards.",
    details: ["Direct grower partnerships", "Quality verification", "Variety selection"],
  },
  {
    number: 2,
    icon: ClipboardCheck,
    title: "USDA Inspection",
    description: "All apples undergo thorough APHIS pre-export inspection to ensure they meet export requirements.",
    details: ["APHIS certification", "Quality grading", "Pest inspection"],
  },
  {
    number: 3,
    icon: FileText,
    title: "Phytosanitary Certification",
    description: "Required documentation for Ghanaian import clearance is obtained from authorized agencies.",
    details: ["Phytosanitary certificate", "Health certificates", "Origin documentation"],
  },
  {
    number: 4,
    icon: Thermometer,
    title: "Cold-Chain Handling",
    description: "Temperature controlled storage and loading ensures optimal freshness throughout the journey.",
    details: ["Temperature monitoring", "Controlled atmosphere", "Pre-cooling process"],
  },
  {
    number: 5,
    icon: Ship,
    title: "Shipping",
    description: "Choose between sea freight (25-35 days) or air freight (2-4 days) based on your timeline and budget.",
    details: ["Reefer container (25-35 days)", "Air freight (2-4 days)", "Real-time tracking"],
  },
  {
    number: 6,
    icon: FileSearch,
    title: "Customs Clearance",
    description: "We coordinate with FDA Ghana and PPRSD to ensure smooth customs clearance at destination.",
    details: ["FDA Ghana coordination", "PPRSD compliance", "Documentation support"],
  },
  {
    number: 7,
    icon: Truck,
    title: "Delivery",
    description: "Final delivery to your warehouse or distribution center with maintained cold-chain integrity.",
    details: ["Warehouse delivery", "Distribution support", "Quality verification"],
  },
]

export default function ExportProcessPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
                How We Work
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
                Our Export Process
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                From farm to market, we manage every step of the export process with precision and care. Our streamlined operations ensure your produce arrives fresh and on time.
              </p>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/reefer-container.jpg"
                alt="Reefer shipping container"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-24 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
              Step-by-Step Export Journey
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our comprehensive process ensures quality and compliance at every stage
            </p>
          </div>

          {/* Desktop Timeline */}
          <div className="hidden lg:block relative">
            {/* Timeline Line */}
            <div className="absolute top-24 left-0 right-0 h-1 bg-border" />
            <div className="absolute top-24 left-0 h-1 bg-primary" style={{ width: "100%" }} />

            <div className="grid grid-cols-7 gap-4">
              {steps.map((step) => (
                <div key={step.number} className="relative flex flex-col items-center">
                  {/* Step Circle */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-4 shadow-lg">
                      <step.icon className="h-8 w-8" />
                    </div>
                    <span className="text-sm font-bold text-primary mb-2">Step {step.number}</span>
                  </div>
                  {/* Content */}
                  <div className="text-center mt-4">
                    <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{step.description}</p>
                    <ul className="space-y-1">
                      {step.details.map((detail) => (
                        <li key={detail} className="text-xs text-muted-foreground">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex gap-6">
                {/* Timeline Line */}
                {index !== steps.length - 1 && (
                  <div className="absolute left-7 top-16 bottom-0 w-0.5 bg-border" />
                )}
                {/* Step Circle */}
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center z-10">
                  <step.icon className="h-7 w-7" />
                </div>
                {/* Content */}
                <div className="flex-1 pb-8">
                  <span className="text-sm font-bold text-primary">Step {step.number}</span>
                  <h3 className="font-semibold text-foreground text-lg mt-1 mb-2">{step.title}</h3>
                  <p className="text-muted-foreground mb-3">{step.description}</p>
                  <ul className="space-y-1">
                    {step.details.map((detail) => (
                      <li key={detail} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Options */}
      <section className="py-24 bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4 text-balance">
              Shipping Options
            </h2>
            <p className="text-background/70 max-w-2xl mx-auto text-pretty">
              Choose the shipping method that best fits your timeline and budget requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-background/5 rounded-xl p-8 hover:bg-background/10 transition-colors">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/20 text-primary mb-6">
                <Ship className="h-7 w-7" />
              </div>
              <h3 className="font-semibold text-2xl mb-2">Sea Freight</h3>
              <div className="text-primary font-bold text-lg mb-4">25-35 Days</div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-background/80">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  40ft reefer containers
                </li>
                <li className="flex items-center gap-3 text-background/80">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Temperature controlled
                </li>
                <li className="flex items-center gap-3 text-background/80">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Cost-effective for bulk orders
                </li>
                <li className="flex items-center gap-3 text-background/80">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Full container loads
                </li>
              </ul>
            </div>

            <div className="bg-background/5 rounded-xl p-8 hover:bg-background/10 transition-colors">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/20 text-primary mb-6">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <h3 className="font-semibold text-2xl mb-2">Air Freight</h3>
              <div className="text-primary font-bold text-lg mb-4">2-4 Days</div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-background/80">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Rapid delivery
                </li>
                <li className="flex items-center gap-3 text-background/80">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Ideal for urgent orders
                </li>
                <li className="flex items-center gap-3 text-background/80">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Premium freshness
                </li>
                <li className="flex items-center gap-3 text-background/80">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Flexible quantities
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-secondary-foreground mb-4 text-balance">
            Start Your Export Journey
          </h2>
          <p className="text-secondary-foreground/80 max-w-2xl mx-auto mb-8 text-lg text-pretty">
            Ready to import premium USA apples to Ghana? Contact us to discuss your requirements and get a customized quote.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-card text-card-foreground hover:bg-card/90 text-base px-8"
          >
            <Link href="/contact">
              Request a Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
