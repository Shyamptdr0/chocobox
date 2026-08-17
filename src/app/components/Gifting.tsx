import Image from "next/image";

const occasions = [
  { label: "Weddings", icon: "💍" },
  { label: "Birthdays", icon: "🎂" },
  { label: "Festivals", icon: "✨" },
  { label: "Corporate", icon: "🏢" },
];

export function Gifting() {
  return (
    <section id="gifting" className="py-28 md:py-40 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-cream-dark/60 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Image column */}
          <div className="relative">
            {/* Decorative offset frame */}
            <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl border border-gold/15" />
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] img-zoom shadow-2xl shadow-brown-900/20">
              <Image
                src="/giftbox.jpg"
                alt="Luxury chocolate gift hamper"
                fill
                className="object-cover group-hover:scale-[1.07] transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Subtle inner vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-brown-900/30 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 bg-brown-900 text-cream rounded-2xl px-6 py-4 shadow-xl border border-brown-700/60">
              <p className="text-2xl font-semibold" style={{ fontFamily: "var(--font-playfair)" }}>500+</p>
              <p className="text-[11px] text-brown-400 tracking-[0.12em] uppercase mt-0.5">Happy Customers</p>
            </div>
          </div>

          {/* Content column */}
          <div className="lg:pl-4">
            <p className="text-[11px] font-medium tracking-[0.22em] text-gold uppercase mb-5">
              Gifting & Hampers
            </p>
            <h2
              className="text-4xl md:text-5xl font-semibold text-brown-900 tracking-tight leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Make Every<br />
              Occasion <em className="not-italic italic text-gold">Special</em>
            </h2>
            <p className="text-brown-500 leading-relaxed font-light mb-10 max-w-md text-[15px]">
              From intimate birthday gifts to grand wedding favours — our customized
              chocolate hampers add a touch of sweetness to your celebrations. Each
              box is carefully curated and beautifully packaged.
            </p>

            {/* Occasions */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              {occasions.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-cream-dark/60 border border-brown-200/40 hover:border-gold/30 hover:bg-white transition-all duration-300 cursor-default"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm font-medium text-brown-700">{item.label}</span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/917046380168?text=Hi%2C%20I%20want%20to%20enquire%20about%20gifting%20hampers"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-brown-900 text-cream px-8 py-4 text-[13px] font-semibold tracking-[0.1em] uppercase rounded-full hover:bg-brown-800 hover:shadow-[0_12px_40px_rgba(26,15,9,0.25)] hover:-translate-y-0.5 transition-all duration-300"
            >
              Enquire for Bulk Orders
              <svg className="group-hover:translate-x-1 transition-transform duration-300" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
