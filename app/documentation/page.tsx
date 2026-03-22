import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, FileCheck, ClipboardList, Receipt, ScrollText, Plane, Building2, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Documentation | Eshcol Valley Orchards Exports",
  description: "Complete export documentation checklist including USDA Phytosanitary Certificate, Certificate of Origin, and Ghana FDA coordination.",
}

const documents = [
  {
    icon: FileCheck,
    title: "USDA Phytosanitary Certificate",
    description: "Official certification from USDA APHIS confirming that the produce meets plant health requirements and is free from quarantine pests.",
    required: true,
  },
  {
    icon: FileText,
    title: "Certificate of Origin",
    description: "Documentation certifying that the apples originate from the United States, required for import duty assessment and trade compliance.",
    required: true,
  },
  {
    icon: Receipt,
    title: "Commercial Invoice",
    description: "Detailed invoice listing product descriptions, quantities, values, and terms of sale for customs valuation purposes.",
    required: true,
  },
  {
    icon: ClipboardList,
    title: "Packing List",
    description: "Comprehensive list of all items in the shipment, including weights, dimensions, and carton counts for logistics handling.",
    required: true,
  },
  {
    icon: ScrollText,
    title: "Bill of Lading / Air Waybill",
    description: "Transport document serving as receipt of cargo and contract of carriage between shipper and carrier.",
    required: true,
  },
  {
    icon: Plane,
    title: "Export Declarations",
    description: "Official declarations filed with U.S. Customs and Border Protection for statistical and compliance purposes.",
    required: true,
  },
  {
    icon: Building2,
    title: "Ghana FDA & PPRSD Coordination",
    description: "Pre-arrival notification and coordination with Ghana Food and Drugs Authority and Plant Protection and Regulatory Services Directorate.",
    required: true,
  },
]

const benefits = [
  "Complete documentation preparation",
  "USDA and APHIS liaison",
  "Phytosanitary certificate procurement",
  "Ghana FDA pre-clearance coordination",
  "PPRSD import permit assistance",
  "Customs documentation support",
  "Real-time shipment tracking",
  "Dedicated compliance specialist",
]

export default function DocumentationPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
              Export Compliance
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              Documentation Requirements
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Exporting agricultural products requires comprehensive documentation. We handle all paperwork to ensure your shipment clears customs smoothly in both the USA and Ghana.
            </p>
          </div>
        </div>
      </section>

      {/* Documents Checklist */}
      <section className="py-24 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
              Export Document Checklist
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              Every shipment requires the following documentation for successful export and import clearance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc) => (
              <div
                key={doc.title}
                className="bg-background rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                {doc.required && (
                  <span className="absolute top-4 right-4 text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded-full">
                    Required
                  </span>
                )}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  <doc.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 pr-16">{doc.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{doc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* We Handle Compliance */}
      <section className="py-24 bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
                Full-Service Compliance
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6 leading-tight text-balance">
                We Handle Everything
              </h2>
              <p className="text-background/80 text-lg leading-relaxed mb-8 text-pretty">
                {"Don't worry about navigating complex export regulations. Eshcol Valley Orchards Exports manages the entire documentation process, from obtaining phytosanitary certificates to coordinating with Ghanaian import authorities."}
              </p>
              <p className="text-background/70 leading-relaxed text-pretty">
                Our experienced compliance team ensures all paperwork is accurate, complete, and submitted on time. We maintain direct relationships with USDA APHIS, Ghana FDA, and PPRSD to expedite the clearance process.
              </p>
            </div>

            <div className="bg-background/5 rounded-xl p-8">
              <h3 className="font-semibold text-xl mb-6">Our Compliance Services</h3>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-background/80">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Regulatory Partners */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
              Regulatory Coordination
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              We work directly with key regulatory bodies to ensure smooth export and import processes
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-card rounded-xl shadow-sm">
              <div className="font-bold text-primary text-lg mb-2">USDA APHIS</div>
              <p className="text-sm text-muted-foreground">Animal and Plant Health Inspection Service</p>
            </div>
            <div className="text-center p-6 bg-card rounded-xl shadow-sm">
              <div className="font-bold text-primary text-lg mb-2">FDA Ghana</div>
              <p className="text-sm text-muted-foreground">Food and Drugs Authority</p>
            </div>
            <div className="text-center p-6 bg-card rounded-xl shadow-sm">
              <div className="font-bold text-primary text-lg mb-2">PPRSD</div>
              <p className="text-sm text-muted-foreground">Plant Protection and Regulatory Services</p>
            </div>
            <div className="text-center p-6 bg-card rounded-xl shadow-sm">
              <div className="font-bold text-primary text-lg mb-2">Ghana Customs</div>
              <p className="text-sm text-muted-foreground">Customs Division - Ghana Revenue Authority</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-secondary-foreground mb-4 text-balance">
            Questions About Export Compliance?
          </h2>
          <p className="text-secondary-foreground/80 max-w-2xl mx-auto mb-8 text-lg text-pretty">
            Our compliance specialists are ready to answer your questions and guide you through the documentation process.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-card text-card-foreground hover:bg-card/90 text-base px-8"
          >
            <Link href="/contact">
              Contact Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
