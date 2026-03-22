"use client"

import { Shield, FileCheck, Thermometer, Store, Handshake } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: Shield,
    title: "USDA & APHIS Certified",
    description: "Full compliance with United States Department of Agriculture standards",
  },
  {
    icon: FileCheck,
    title: "FDA Ghana & PPRSD Compliant",
    description: "Meeting all Ghanaian import regulations and requirements",
  },
  {
    icon: Thermometer,
    title: "Temperature Controlled",
    description: "End-to-end cold-chain logistics for optimal freshness",
  },
  {
    icon: Store,
    title: "Wholesale & Retail Supply",
    description: "Flexible volumes for supermarkets and distributors",
  },
  {
    icon: Handshake,
    title: "Direct USA Partnerships",
    description: "Sourcing directly from premium American growers",
  },
]

export function FeatureIcons() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Why Eshcol Valley Orchards Exports
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            We combine agricultural expertise with logistics excellence to deliver premium produce across continents.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                "group text-center p-6 rounded-xl transition-all duration-500 hover:bg-muted",
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
