import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check, Package, Truck, Plane, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Products | Eshcol Valley Orchards Exports",
  description: "Explore our premium apple varieties including Honeycrisp, Gala, Fuji, Granny Smith, and Organic apples exported from USA to Ghana.",
}

const products = [
  {
    name: "Honeycrisp",
    image: "/images/honeycrisp-apple.jpg",
    description: "Known for its exceptionally crisp texture and balanced sweet-tart flavor. A premium variety prized by consumers worldwide.",
    features: ["Crisp, juicy texture", "Sweet with mild tartness", "Excellent shelf life", "Premium market positioning"],
    exportSuitability: "Excellent - High demand in premium retail markets",
  },
  {
    name: "Gala",
    image: "/images/gala-apple.jpg",
    description: "Sweet, aromatic apples with distinctive red and yellow striped skin. Perfect for fresh consumption and retail display.",
    features: ["Naturally sweet flavor", "Beautiful appearance", "Consistent quality", "Versatile use"],
    exportSuitability: "Excellent - Popular variety with broad market appeal",
  },
  {
    name: "Fuji",
    image: "/images/fuji-apple.jpg",
    description: "Super sweet apples with a dense, crunchy texture. Exceptional storage qualities make them ideal for long-distance export.",
    features: ["Very sweet taste", "Dense, crunchy flesh", "Long storage life", "High sugar content"],
    exportSuitability: "Excellent - Superior storage and transport tolerance",
  },
  {
    name: "Granny Smith",
    image: "/images/granny-smith-apple.jpg",
    description: "Bright green apples with a sharp, tart flavor. Popular for both fresh eating and culinary applications.",
    features: ["Tart, tangy flavor", "Firm texture", "Versatile for cooking", "Bright green color"],
    exportSuitability: "Excellent - Long shelf life and distinct appearance",
  },
  {
    name: "Organic Apples",
    image: "/images/organic-apples.jpg",
    description: "USDA Organic certified apple varieties grown without synthetic pesticides. Meeting growing demand for organic produce.",
    features: ["USDA Organic certified", "No synthetic pesticides", "Sustainable farming", "Premium pricing"],
    exportSuitability: "Excellent - Growing organic market segment",
  },
]

const packaging = [
  {
    icon: Package,
    title: "18kg Export Cartons",
    description: "Standard export packaging optimized for handling and stacking. Each carton contains premium graded apples with protective lining.",
  },
  {
    icon: Truck,
    title: "Palletized for 40ft Reefer",
    description: "Palletized loads configured for efficient loading into refrigerated containers. Maximizes container utilization while ensuring proper air circulation.",
  },
  {
    icon: Plane,
    title: "Air Freight Packaging",
    description: "Specialized packaging for urgent air shipments. Designed to withstand rapid transit while maintaining product integrity.",
  },
]

export default function ProductsPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
              Our Products
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              Premium Apple Varieties
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              We export only the finest apple varieties from certified USA growers. Each variety is selected for its quality, flavor, and suitability for export to West African markets.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {products.map((product, index) => (
              <div
                key={product.name}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    {product.name}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {product.description}
                  </p>
                  <ul className="space-y-3 mb-6">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-secondary flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="bg-secondary/10 rounded-lg p-4">
                    <span className="text-sm font-medium text-secondary">Export Suitability:</span>
                    <p className="text-sm text-foreground mt-1">{product.exportSuitability}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging Options */}
      <section className="py-24 bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
              Logistics
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4 text-balance">
              Packaging Options
            </h2>
            <p className="text-background/70 max-w-2xl mx-auto text-pretty">
              We offer flexible packaging solutions to meet your specific import requirements and market needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packaging.map((option) => (
              <div
                key={option.title}
                className="bg-background/5 rounded-xl p-8 hover:bg-background/10 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/20 text-primary mb-6">
                  <option.icon className="h-7 w-7" />
                </div>
                <h3 className="font-semibold text-xl mb-3">{option.title}</h3>
                <p className="text-background/70 leading-relaxed">{option.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-secondary-foreground mb-4 text-balance">
            Ready to Order?
          </h2>
          <p className="text-secondary-foreground/80 max-w-2xl mx-auto mb-8 text-lg text-pretty">
            Contact us today to discuss your wholesale requirements and receive a customized quote for your business.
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
