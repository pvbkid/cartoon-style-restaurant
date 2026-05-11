export function AboutSection() {
  const features = [
    { icon: "👨‍🍳", title: "Expert Chefs", description: "Our talented chefs create magic in the kitchen" },
    { icon: "🥬", title: "Fresh Ingredients", description: "Locally sourced, always fresh, always delicious" },
    { icon: "👨‍👩‍👧‍👦", title: "Family Friendly", description: "Fun for kids, relaxing for parents" },
    { icon: "🎉", title: "Party Ready", description: "Perfect venue for birthdays and celebrations" },
  ]

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/30 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <span className="text-6xl mb-4 block">✨</span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Our <span className="text-accent">Story</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
              Welcome to Yummy Town, where every meal is an adventure! Founded in 2015 by Chef Marco 
              and his wife Elena, our restaurant started as a small family kitchen with a big dream: 
              to create a place where families could enjoy amazing food in a fun, vibrant atmosphere.
            </p>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Today, we&apos;ve grown into the neighborhood&apos;s favorite spot for celebrations, 
              casual dinners, and everything in between. Our colorful decor, friendly staff, and 
              mouthwatering dishes keep customers coming back for more!
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="bg-primary/10 rounded-2xl px-6 py-4 text-center">
                <div className="text-3xl font-bold text-primary">10+</div>
                <div className="text-muted-foreground font-medium">Years of Joy</div>
              </div>
              <div className="bg-accent/10 rounded-2xl px-6 py-4 text-center">
                <div className="text-3xl font-bold text-accent">50+</div>
                <div className="text-muted-foreground font-medium">Menu Items</div>
              </div>
              <div className="bg-secondary/50 rounded-2xl px-6 py-4 text-center">
                <div className="text-3xl font-bold text-foreground">1M+</div>
                <div className="text-muted-foreground font-medium">Happy Meals</div>
              </div>
            </div>
          </div>

          {/* Chef Illustration Card */}
          <div className="relative">
            <div className="bg-card rounded-[3rem] border-4 border-primary p-8 shadow-2xl relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 text-4xl">🌟</div>
              <div className="absolute bottom-4 left-4 text-3xl">🍳</div>
              
              {/* Chef character */}
              <div className="text-center py-8">
                <div className="text-[10rem] leading-none mb-4">👨‍🍳</div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Chef Marco</h3>
                <p className="text-muted-foreground italic">&quot;Cooking with love is my secret ingredient!&quot;</p>
              </div>

              {/* Background pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="grid grid-cols-4 gap-4 p-4 text-6xl">
                  {Array(16).fill("🍴").map((emoji, i) => (
                    <span key={i}>{emoji}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -left-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-full font-bold shadow-lg text-lg">
              Award Winning! 🏆
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-2xl p-6 text-center border-2 border-border hover:border-accent transition-all hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
