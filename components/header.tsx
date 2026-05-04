"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

export function Header() {
  return (
    <header className="bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Book Button */}
          <Button
            className="rounded-full px-6 py-2 text-xs font-bold uppercase tracking-wider transition-transform hover:scale-105"
            asChild
          >
            <Link href="#contact">Book My Appointment</Link>
          </Button>

          {/* Logo */}
          <div className="text-center">
            <h1 className="font-serif text-2xl md:text-3xl font-bold tracking-widest uppercase">
              Velvet Nails
            </h1>
            <p className="text-sm italic text-muted-foreground mt-0.5" style={{ fontFamily: 'cursive' }}>
              by Sofia
            </p>
          </div>

          {/* Cart Icon */}
          <button className="relative p-2 hover:opacity-70 transition-opacity">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
              0
            </span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-4 flex justify-center gap-6 md:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide hover:underline underline-offset-4 transition-all"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
