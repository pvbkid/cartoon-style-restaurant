"use client"

const galleryItems = [
  { emoji: "🍔", title: "Our Famous Burger", bg: "bg-primary/20" },
  { emoji: "👨‍👩‍👧‍👦", title: "Happy Families", bg: "bg-accent/20" },
  { emoji: "🎂", title: "Birthday Celebrations", bg: "bg-secondary" },
  { emoji: "🍕", title: "Fresh Pizza", bg: "bg-chart-5/20" },
  { emoji: "🏠", title: "Cozy Interior", bg: "bg-muted" },
  { emoji: "🍨", title: "Sweet Desserts", bg: "bg-primary/30" },
  { emoji: "🎉", title: "Party Vibes", bg: "bg-accent/30" },
  { emoji: "👨‍🍳", title: "Our Kitchen", bg: "bg-secondary/80" },
]

export function GallerySection() {
  return (
    <section id="gallery" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-6xl mb-4 block">📸</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Gallery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Take a peek at our colorful world of delicious food and happy moments!
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className={`${item.bg} rounded-3xl aspect-square flex flex-col items-center justify-center p-6 border-4 border-card hover:border-primary transition-all hover:scale-105 hover:shadow-xl cursor-pointer group relative overflow-hidden`}
              style={{
                borderRadius: index % 2 === 0 
                  ? "255px 15px 225px 15px/15px 225px 15px 255px" 
                  : "15px 225px 15px 255px/255px 15px 225px 15px",
              }}
            >
              {/* Emoji */}
              <span className="text-6xl sm:text-7xl lg:text-8xl group-hover:scale-110 transition-transform">
                {item.emoji}
              </span>
              
              {/* Title overlay on hover */}
              <div className="absolute bottom-0 left-0 right-0 bg-card/90 backdrop-blur-sm p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-center font-bold text-foreground">{item.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Fun CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-4">
            Follow us for more yummy content! 📱
          </p>
          <div className="flex justify-center gap-4">
            <a 
              href="#" 
              className="text-4xl hover:scale-125 transition-transform"
              aria-label="Instagram"
            >
              📷
            </a>
            <a 
              href="#" 
              className="text-4xl hover:scale-125 transition-transform"
              aria-label="Facebook"
            >
              👍
            </a>
            <a 
              href="#" 
              className="text-4xl hover:scale-125 transition-transform"
              aria-label="TikTok"
            >
              🎵
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
