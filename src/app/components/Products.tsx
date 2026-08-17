import Image from "next/image";

const products = [
  {
    name: "Assorted Bites",
    desc: "Rasmalai, Oreo, Kajukatli, Bounty, Makhana & more",
    price: "Starting ₹199",
    tag: "Bestseller",
    image: "/bites.jpg",
  },
  {
    name: "Chocolate Bars",
    desc: "Dryfruit, Caramel, Kunafa & Customized bars",
    price: "Starting ₹149",
    tag: "Popular",
    image: "/bars.jpg",
  },
  {
    name: "Stuffed Dates",
    desc: "Almond, Cashew & Cranberry stuffed dates coated in chocolate",
    price: "Starting ₹249",
    tag: "Premium",
    image: "/dates.jpg",
  },
  {
    name: "Chocolate Rocks",
    desc: "Almond rocks & Hazelnut rocks — crunchy, indulgent",
    price: "Starting ₹179",
    tag: "New",
    image: "/rocks.jpg",
  },
];

export function Products() {
  return (
    <section id="products" className="py-28 md:py-40 bg-brown-900 relative overflow-hidden noise">
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(196,154,60,0.08),transparent)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="ornament justify-start text-[11px] font-medium tracking-[0.22em] text-gold uppercase mb-5 before:hidden">
              Our Collection
            </p>
            <h2
              className="text-4xl md:text-6xl font-semibold text-cream tracking-tight leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Handpicked<br />
              <span className="italic text-gold">Indulgences</span>
            </h2>
          </div>
          <p className="text-brown-400 max-w-xs leading-relaxed font-light text-sm md:text-right">
            Crafted from scratch using premium Belgian couverture, fresh dry fruits & zero preservatives.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="group relative rounded-3xl overflow-hidden bg-brown-800/60 border border-brown-700/40 hover:border-gold/25 transition-all duration-700 card-premium"
            >
              {/* Tag */}
              <div className="absolute top-4 left-4 z-20">
                <span className="inline-block bg-gold text-brown-900 text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1 rounded-full">
                  {product.tag}
                </span>
              </div>

              {/* Image */}
              <div className="img-zoom relative aspect-[16/10] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-[1.07] transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                {/* Gradient over image bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-brown-900 via-brown-900/30 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      className="text-xl font-semibold text-cream mb-1.5 leading-snug"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {product.name}
                    </h3>
                    <p className="text-sm text-brown-400 font-light leading-relaxed">
                      {product.desc}
                    </p>
                  </div>
                  <span className="flex-shrink-0 text-sm font-semibold text-gold whitespace-nowrap">
                    {product.price}
                  </span>
                </div>

                {/* Order link */}
                <a
                  href={`https://wa.me/917046380168?text=Hi%2C%20I%20would%20like%20to%20order%20${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.1em] uppercase text-gold/70 hover:text-gold transition-colors duration-300 group/link"
                >
                  Order Now
                  <svg className="group-hover/link:translate-x-1 transition-transform duration-300" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href="https://wa.me/917046380168?text=Hi%2C%20I%20want%20to%20see%20the%20full%20menu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-gold/30 text-gold px-8 py-4 text-[13px] font-medium tracking-[0.1em] uppercase rounded-full hover:bg-gold hover:text-brown-900 transition-all duration-400 hover:shadow-[0_12px_40px_rgba(196,154,60,0.25)]"
          >
            View Full Menu
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
