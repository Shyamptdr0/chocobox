const testimonials = [
  {
    name: "Priya S.",
    initials: "PS",
    text: "The Rasmalai bites were absolutely divine! Ordered for my sister's wedding and everyone loved them. Will definitely order again.",
    occasion: "Wedding Gifting",
  },
  {
    name: "Rahul M.",
    initials: "RM",
    text: "Best handmade chocolates I've ever tried. The quality is unmatched and the packaging was so premium. Perfect for Diwali gifts.",
    occasion: "Diwali Hamper",
  },
  {
    name: "Sneha P.",
    initials: "SP",
    text: "Ordered the stuffed dates box for Raksha Bandhan. My brother couldn't stop eating them! Fresh, tasty and beautifully packed.",
    occasion: "Raksha Bandhan",
  },
];

export function Testimonials() {
  return (
    <section className="py-28 md:py-40 bg-brown-900 relative overflow-hidden noise">
      {/* Decorative glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(196,154,60,0.07),transparent)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="ornament text-[11px] font-medium tracking-[0.22em] text-gold uppercase mb-5 before:bg-brown-600 after:bg-brown-600 before:opacity-50 after:opacity-50">
            What People Say
          </p>
          <h2
            className="text-4xl md:text-6xl font-semibold text-cream tracking-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Sweet <span className="italic text-gold">Words</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="card-premium relative p-8 rounded-3xl bg-brown-800/50 border border-brown-700/40 hover:border-gold/25 overflow-hidden backdrop-blur-sm"
            >
              {/* Top gold accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="text-gold">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Large quote */}
              <div
                className="text-[72px] leading-none text-gold/10 font-semibold block mb-2 -mt-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                "
              </div>

              <p className="text-brown-300 leading-relaxed font-light mb-8 text-sm">
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/25 flex items-center justify-center text-gold text-xs font-semibold flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-cream">{t.name}</p>
                  <p className="text-[11px] text-brown-500 mt-0.5 tracking-wider uppercase">{t.occasion}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
