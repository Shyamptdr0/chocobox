export function About() {
  const features = [
    {
      num: "01",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ),
      title: "Made with Love",
      desc: "Every chocolate is handcrafted with passion and care, ensuring each piece is a work of art.",
    },
    {
      num: "02",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      title: "Finest Ingredients",
      desc: "We source premium cocoa, Belgian couverture and the finest dry fruits for unmatched quality.",
    },
    {
      num: "03",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
        </svg>
      ),
      title: "Custom Orders",
      desc: "Personalized gift boxes and hampers for weddings, festivals, birthdays & corporate events.",
    },
    {
      num: "04",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      title: "No Preservatives",
      desc: "Fresh, preservative-free chocolates made in small batches to maintain the highest quality.",
    },
  ];

  return (
    <section id="about" className="py-28 md:py-40 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(196,154,60,0.05),transparent)]" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="ornament text-[11px] font-medium tracking-[0.22em] text-gold uppercase mb-5">
            Our Story
          </p>
          <h2
            className="text-4xl md:text-6xl font-semibold text-brown-900 tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Crafted with{" "}
            <span className="italic text-gold">Purpose</span>
          </h2>
          <p className="mt-6 text-brown-500 max-w-xl mx-auto leading-relaxed font-light text-[15px]">
            From our small kitchen in Bhilad to your celebrations — we believe every
            occasion deserves something sweet, something special, something handmade.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="card-premium group relative p-8 rounded-3xl bg-white border border-brown-200/30 hover:border-gold/30 overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Number */}
              <span className="text-[11px] font-medium tracking-[0.2em] text-brown-200 uppercase mb-6 block">
                {f.num}
              </span>

              {/* Icon */}
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-gold/8 text-gold mb-5 group-hover:bg-gold group-hover:text-brown-900 transition-all duration-500">
                {f.icon}
              </div>

              <h3 className="text-[15px] font-semibold text-brown-900 mb-2.5 tracking-wide">
                {f.title}
              </h3>
              <p className="text-sm text-brown-400 leading-relaxed font-light">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
