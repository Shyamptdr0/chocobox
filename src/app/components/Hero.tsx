import Image from "next/image";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Full-bleed background */}
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="Luxury handmade chocolates"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Rich dark overlay — left heavy for text contrast, lighter on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-brown-900/95 via-brown-900/75 to-brown-900/30" />
        {/* Vertical vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-brown-900/40 via-transparent to-brown-900/60" />
        {/* Bottom blend to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-cream to-transparent" />
      </div>

      {/* Decorative side border line */}
      <div className="absolute left-0 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-gold/40 to-transparent hidden lg:block" />

      <div className="relative z-20 max-w-6xl mx-auto px-6 lg:px-8 pt-36 pb-40">
        <div className="max-w-2xl">

          {/* Badge */}
          <div className="animate-fade-in-up opacity-0 inline-flex items-center gap-3 border border-gold/25 rounded-full px-5 py-2 mb-10 backdrop-blur-sm bg-brown-900/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            <span className="text-[11px] font-medium tracking-[0.18em] text-gold/90 uppercase">
              Handcrafted with Love · Bhilad, Vapi
            </span>
          </div>

          {/* Heading */}
          <h1
            className="animate-fade-in-up opacity-0 delay-100 text-5xl md:text-7xl lg:text-[5.5rem] font-semibold leading-[1.05] tracking-tight text-cream mb-7"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Moments<br />
            Made{" "}
            <em className="not-italic gold-shimmer">Sweeter</em>
          </h1>

          {/* Sub */}
          <p className="animate-fade-in-up opacity-0 delay-200 text-base md:text-lg text-cream/65 leading-relaxed mb-10 max-w-md font-light">
            Premium handmade chocolates crafted with the finest Belgian couverture.
            Every bite tells a story of love, quality & perfection.
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up opacity-0 delay-300 flex flex-wrap gap-4 items-center">
            <a
              href="#products"
              className="group inline-flex items-center gap-2.5 bg-gold text-brown-900 px-8 py-4 text-[13px] font-bold tracking-[0.1em] uppercase rounded-full transition-all duration-300 hover:bg-gold-light hover:shadow-[0_12px_40px_rgba(196,154,60,0.4)] hover:-translate-y-0.5"
            >
              Explore Collection
              <svg className="group-hover:translate-x-1 transition-transform duration-300" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="https://wa.me/917046380168?text=Hi%2C%20I%20would%20like%20to%20order%20chocolates"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-cream/20 text-cream/80 px-8 py-4 text-[13px] font-medium tracking-[0.1em] uppercase rounded-full backdrop-blur-sm hover:border-cream/50 hover:text-cream hover:bg-cream/5 transition-all duration-300"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Order via WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-up opacity-0 delay-500 mt-20 flex gap-10 md:gap-16">
            {[
              { val: "20+", label: "Varieties" },
              { val: "100%", label: "Handmade" },
              { val: "0", label: "Preservatives" },
            ].map((s, i) => (
              <div key={s.label} className="flex flex-col items-start">
                <p className="text-3xl md:text-4xl font-semibold text-cream" style={{ fontFamily: "var(--font-playfair)" }}>
                  {s.val}
                </p>
                <p className="text-[10px] font-medium text-cream/40 tracking-[0.18em] uppercase mt-1.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating scroll cue */}
      <div className="animate-fade-in-up opacity-0 delay-700 absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] text-cream/30 uppercase">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-cream/30 to-transparent" />
      </div>
    </section>
  );
}
