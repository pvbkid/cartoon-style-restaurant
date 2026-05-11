"use client"

import { useState } from "react"

const menuCategories = [
  {
    name: "Starters",
    icon: "🥗",
    color: "bg-accent",
    items: [
      { name: "Crispy Mozzarella Sticks", price: "$8.99", icon: "🧀", description: "Golden fried cheese with marinara dip" },
      { name: "Rainbow Nachos", price: "$12.99", icon: "🌈", description: "Loaded nachos with colorful toppings" },
      { name: "Garlic Bread Bites", price: "$6.99", icon: "🥖", description: "Buttery garlic goodness" },
      { name: "Soup of the Day", price: "$7.99", icon: "🍲", description: "Ask your server for today's special" },
    ],
  },
  {
    name: "Mains",
    icon: "🍔",
    color: "bg-primary",
    items: [
      { name: "Mega Burger Deluxe", price: "$16.99", icon: "🍔", description: "Double patty with all the fixings" },
      { name: "Pepperoni Pizza Party", price: "$18.99", icon: "🍕", description: "Classic pepperoni with extra cheese" },
      { name: "Taco Fiesta Platter", price: "$14.99", icon: "🌮", description: "Three tacos with rice and beans" },
      { name: "Grilled Chicken Plate", price: "$15.99", icon: "🍗", description: "Herb-marinated chicken with veggies" },
    ],
  },
  {
    name: "Desserts",
    icon: "🍰",
    color: "bg-secondary",
    items: [
      { name: "Chocolate Lava Cake", price: "$9.99", icon: "🍫", description: "Warm chocolate with ice cream" },
      { name: "Rainbow Ice Cream Sundae", price: "$8.99", icon: "🍨", description: "Three scoops with toppings galore" },
      { name: "Fresh Fruit Tart", price: "$7.99", icon: "🥧", description: "Seasonal fruits on cream" },
      { name: "Donut Tower", price: "$11.99", icon: "🍩", description: "Stack of mini donuts" },
    ],
  },
  {
    name: "Drinks",
    icon: "🥤",
    color: "bg-chart-5",
    items: [
      { name: "Fresh Lemonade", price: "$4.99", icon: "🍋", description: "Freshly squeezed with mint" },
      { name: "Berry Blast Smoothie", price: "$6.99", icon: "🫐", description: "Mixed berries with yogurt" },
      { name: "Chocolate Milkshake", price: "$5.99", icon: "🥛", description: "Thick and creamy classic" },
      { name: "Tropical Punch", price: "$4.99", icon: "🍹", description: "Pineapple, mango, and passion fruit" },
    ],
  },
]

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section id="menu" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-6xl mb-4 block">📋</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Yummy</span> Menu
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From savory starters to sweet treats, every dish is made with love and a sprinkle of fun!
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {menuCategories.map((category, index) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(index)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-lg font-semibold transition-all hover:scale-105 ${
                activeCategory === index
                  ? `${category.color} text-card shadow-lg scale-105`
                  : "bg-card text-foreground border-2 border-border hover:border-primary"
              }`}
            >
              <span className="text-2xl">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuCategories[activeCategory].items.map((item, index) => (
            <div
              key={item.name}
              className="bg-card rounded-3xl p-6 border-4 border-border hover:border-primary transition-all hover:shadow-xl hover:-translate-y-1 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="text-5xl group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-foreground">{item.name}</h3>
                    <span className="text-xl font-bold text-primary">{item.price}</span>
                  </div>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Fun footer */}
        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground">
            🌶️ Ask about our spicy options! | 🥬 Vegetarian friendly | 🚫 Allergy info available
          </p>
        </div>
      </div>
    </section>
  )
}
