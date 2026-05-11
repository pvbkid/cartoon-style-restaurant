"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Thank you for your reservation! We'll contact you soon! 🎉")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/20 rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-6xl mb-4 block">🎈</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Reserve Your <span className="text-accent">Table</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Book your spot for an unforgettable dining experience!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Reservation Form */}
          <div className="bg-card rounded-3xl p-8 border-4 border-primary shadow-xl">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <span>📝</span> Make a Reservation
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-medium">
                  Your Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  className="rounded-xl border-2 border-border focus:border-primary h-12 text-lg"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="rounded-xl border-2 border-border focus:border-primary h-12"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground font-medium">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={handleChange}
                    className="rounded-xl border-2 border-border focus:border-primary h-12"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-foreground font-medium">
                    Date
                  </Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="rounded-xl border-2 border-border focus:border-primary h-12"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time" className="text-foreground font-medium">
                    Time
                  </Label>
                  <Input
                    id="time"
                    name="time"
                    type="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="rounded-xl border-2 border-border focus:border-primary h-12"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guests" className="text-foreground font-medium">
                    Guests
                  </Label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full rounded-xl border-2 border-border focus:border-primary h-12 px-3 bg-background text-foreground"
                    required
                  >
                    <option value="">Select</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                    <option value="10+">10+ Guests</option>
                  </select>
                </div>
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full rounded-xl text-xl font-bold py-6 mt-4 hover:scale-[1.02] transition-transform"
              >
                Book My Table! 🎉
              </Button>
            </form>
          </div>

          {/* Contact Info Card */}
          <div className="space-y-6">
            <div className="bg-accent text-accent-foreground rounded-3xl p-8 border-4 border-card shadow-xl">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span>📍</span> Find Us Here
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <span className="text-3xl">🏠</span>
                  <div>
                    <p className="font-semibold text-lg">Address</p>
                    <p className="opacity-90">123 Yummy Street, Foodville, FL 12345</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <span className="text-3xl">📞</span>
                  <div>
                    <p className="font-semibold text-lg">Phone</p>
                    <p className="opacity-90">(555) 123-YUMMY</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <span className="text-3xl">✉️</span>
                  <div>
                    <p className="font-semibold text-lg">Email</p>
                    <p className="opacity-90">hello@yummytown.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-secondary rounded-3xl p-8 border-4 border-card shadow-xl">
              <h3 className="text-2xl font-bold text-secondary-foreground mb-4 flex items-center gap-2">
                <span>⏰</span> Opening Hours
              </h3>
              
              <div className="space-y-3 text-secondary-foreground">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Mon - Thu</span>
                  <span>11:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Fri - Sat</span>
                  <span>11:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Sunday</span>
                  <span>10:00 AM - 9:00 PM</span>
                </div>
              </div>
              
              <p className="mt-4 text-sm opacity-80">
                🎈 Happy Hour: Mon-Fri 3-6 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
