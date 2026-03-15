"use client"

import { Target, Eye, TrendingUp } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const stats = [
  { value: "5+", label: "Apple Varieties" },
  { value: "6+", label: "Ghana Regions" },
  { value: "100%", label: "Cold-Chain Coverage" },
  { value: "24/7", label: "Customer Support" },
]

export function MissionSection() {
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
    <section ref={sectionRef} className="py-24 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className={cn(
              "transition-all duration-700",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            )}
          >
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
              Our Mission
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6 leading-tight text-balance">
              Connecting World-Class Growers with Growing Markets
            </h2>
            <p className="text-background/80 text-lg leading-relaxed mb-8 text-pretty">
              To connect world-class apple growers with Ghana&apos;s expanding retail and wholesale markets through reliable logistics, transparent pricing, and uncompromising quality.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Quality First</h3>
                  <p className="text-background/70 text-sm">Premium produce from certified USA growers</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Full Transparency</h3>
                  <p className="text-background/70 text-sm">Clear pricing and documentation at every step</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Market Growth</h3>
                  <p className="text-background/70 text-sm">Supporting West Africa&apos;s expanding produce sector</p>
                </div>
              </div>
            </div>
          </div>

          <div
            className={cn(
              "transition-all duration-700 delay-300",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            )}
          >
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={cn(
                    "bg-background/5 rounded-xl p-6 text-center hover:bg-background/10 transition-colors",
                    index % 2 === 1 ? "mt-8" : ""
                  )}
                >
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-background/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
