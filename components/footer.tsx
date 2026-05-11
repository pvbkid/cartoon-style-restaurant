export function Footer() {
  const quickLinks = [
    { label: "Menu", href: "#menu" },
    { label: "About Us", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reservations", href: "#contact" },
  ]

  return (
    <footer className="bg-foreground text-background py-12 px-4 relative overflow-hidden">
      {/* Top wave decoration */}
      <div className="absolute top-0 left-0 right-0 -translate-y-full">
        <svg viewBox="0 0 1440 60" className="w-full h-auto fill-foreground">
          <path d="M0,32L60,37.3C120,43,240,53,360,53.3C480,53,600,43,720,37.3C840,32,960,32,1080,37.3C1200,43,1320,53,1380,58.7L1440,64L1440,60L1380,60C1320,60,1200,60,1080,60C960,60,840,60,720,60C600,60,480,60,360,60C240,60,120,60,60,60L0,60Z" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-2xl">
                🍔
              </div>
              <span className="text-2xl font-bold text-primary">Yummy Town</span>
            </div>
            <p className="text-background/80 leading-relaxed">
              Where every bite is a party! Join us for delicious food, amazing vibes, 
              and memories that last forever.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>🔗</span> Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-background/80 hover:text-primary transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>📱</span> Follow Us
            </h3>
            <div className="flex gap-4 mb-6">
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-background/10 flex items-center justify-center text-2xl hover:bg-primary hover:scale-110 transition-all"
                aria-label="Instagram"
              >
                📷
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-background/10 flex items-center justify-center text-2xl hover:bg-primary hover:scale-110 transition-all"
                aria-label="Facebook"
              >
                👍
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-background/10 flex items-center justify-center text-2xl hover:bg-primary hover:scale-110 transition-all"
                aria-label="WhatsApp"
              >
                💬
              </a>
            </div>
            <p className="text-background/60 text-sm">
              Tag us @yummytown for a chance to be featured! 🌟
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/60">
            Made with 💖 and lots of 🍕 © {new Date().getFullYear()} Yummy Town Restaurant. 
            All rights reserved.
          </p>
          <p className="text-background/40 text-sm mt-2">
            Spreading joy, one delicious meal at a time! 🎉
          </p>
        </div>
      </div>
    </footer>
  )
}
