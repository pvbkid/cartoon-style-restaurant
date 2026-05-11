"use client"

import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Fun background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-secondary rounded-full opacity-60 animate-pulse" />
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent rounded-full opacity-50 animate-pulse delay-300" />
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-primary/30 rounded-full opacity-40 animate-pulse delay-500" />
        <div className="absolute bottom-20 right-1/3 w-20 h-20 bg-secondary rounded-full opacity-50 animate-pulse delay-700" />
        <div className="absolute top-1/3 left-1/3 w-16 h-16 bg-accent/40 rounded-full opacity-60 animate-pulse delay-200" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        {/* Floating food icons */}
        <div className="flex justify-center gap-4 mb-8 text-5xl sm:text-6xl">
          <span className="animate-bounce" style={{ animationDelay: "0ms" }}>🍕</span>
          <span className="animate-bounce" style={{ animationDelay: "100ms" }}>🍔</span>
          <span className="animate-bounce" style={{ animationDelay: "200ms" }}>🍟</span>
          <span className="animate-bounce" style={{ animationDelay: "300ms" }}>🌮</span>
          <span className="animate-bounce" style={{ animationDelay: "400ms" }}>🍩</span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 text-balance">
          <span className="text-primary">Welcome to</span>
          <br />
          <span className="text-accent">Yummy Town!</span>
        </h1>

        <p className="text-xl sm:text-2xl lg:text-3xl font-medium text-muted-foreground mb-4 max-w-3xl mx-auto text-pretty">
          Where Every Bite is a Party! 🎈
        </p>

        <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
          Join us for a colorful culinary adventure with the whole family. 
          Delicious food, amazing vibes, and memories that last forever!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="text-xl px-10 py-7 rounded-full font-bold shadow-xl hover:scale-105 transition-all hover:shadow-2xl"
          >
            Reserve a Table 🍽️
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-xl px-10 py-7 rounded-full font-bold border-4 border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all hover:scale-105"
          >
            Order Online 📱
          </Button>
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-6 text-muted-foreground">
          <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border-2 border-border">
            <span className="text-2xl">⭐</span>
            <span className="font-semibold">4.9 Rating</span>
          </div>
          <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border-2 border-border">
            <span className="text-2xl">🎉</span>
            <span className="font-semibold">10k+ Happy Customers</span>
          </div>
          <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border-2 border-border">
            <span className="text-2xl">🏆</span>
            <span className="font-semibold">Best Family Restaurant</span>
          </div>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto fill-secondary/30">
          <path d="M0,64L48,69.3C96,75,192,85,288,90.7C384,96,480,96,576,85.3C672,75,768,53,864,48C960,43,1056,53,1152,58.7C1248,64,1344,64,1392,64L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" />
        </svg>
      </div>
    </section>
  )
}
