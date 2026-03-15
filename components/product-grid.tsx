"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const products = [
  {
    name: "Gala",
    image: "/images/gala-apple.jpg",
    description: "Sweet, crisp, and aromatic with a distinctive red and yellow striped skin.",
  },
  {
    name: "Honeycrisp",
    image: "/images/honeycrisp-apple.jpg",
    description: "Explosively crisp texture with a perfect balance of sweet and tart.",
  },
  {
    name: "Fuji",
    image: "/images/fuji-apple.jpg",
    description: "Exceptionally sweet and juicy with a dense, crunchy texture.",
  },
  {
    name: "Granny Smith",
    image: "/images/granny-smith-apple.jpg",
    description: "Bright green with a sharp, tart flavor perfect for cooking.",
  },
  {
    name: "Organic Apples",
    image: "/images/organic-apples.jpg",
    description: "Certified organic varieties grown without synthetic pesticides.",
  },
]

export function ProductGrid() {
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
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-16">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-2 text-balance">
              Featured Products
            </h2>
            <p className="text-muted-foreground">
              Premium apple varieties from America&apos;s finest orchards
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            View All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {products.map((product, index) => (
            <Link
              key={product.name}
              href="/products"
              className={cn(
                "group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500",
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
