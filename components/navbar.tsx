"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: "#menu", label: "Menu" },
    { href: "#about", label: "About" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              🍔
            </div>
            <span className="text-2xl font-bold text-primary">
              Yummy Town
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-lg font-medium text-foreground hover:text-primary transition-colors hover-bounce"
              >
                {link.label}
              </a>
            ))}
            <Button 
              size="lg" 
              className="rounded-full text-lg font-semibold px-6 hover:scale-105 transition-transform shadow-lg"
            >
              Reserve Table 🎉
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl bg-secondary text-secondary-foreground"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-card border-t-2 border-primary/30">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-xl font-medium text-foreground hover:text-primary py-2"
              >
                {link.label}
              </a>
            ))}
            <Button 
              size="lg" 
              className="w-full rounded-full text-lg font-semibold mt-4"
            >
              Reserve Table 🎉
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
