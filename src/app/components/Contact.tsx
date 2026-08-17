const contactMethods = [
  {
    label: "WhatsApp",
    value: "+91 70463 80168",
    href: "https://wa.me/917046380168",
    newTab: true,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="#25D366">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    color: "from-green-600/10 to-green-500/5",
    border: "border-green-800/30 hover:border-green-600/40",
    iconBg: "bg-green-900/30",
  },
  {
    label: "Call Us",
    value: "+91 99983 94760",
    href: "tel:+919998394760",
    newTab: false,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c49a3c" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    color: "from-gold/10 to-gold/5",
    border: "border-brown-700/30 hover:border-gold/40",
    iconBg: "bg-gold/10",
  },
  {
    label: "Instagram",
    value: "@chocobox.india",
    href: "https://www.instagram.com/chocobox.india",
    newTab: true,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E4405F" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="#E4405F" stroke="none" />
      </svg>
    ),
    color: "from-pink-900/10 to-pink-800/5",
    border: "border-pink-900/30 hover:border-pink-700/40",
    iconBg: "bg-pink-900/20",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-28 md:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(196,154,60,0.05),transparent)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="ornament text-[11px] font-medium tracking-[0.22em] text-gold uppercase mb-5">
            Get in Touch
          </p>
          <h2
            className="text-4xl md:text-6xl font-semibold text-brown-900 tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Let&apos;s Create<br />
            Something <span className="italic text-gold">Sweet</span>
          </h2>
          <p className="mt-6 text-brown-400 max-w-md mx-auto leading-relaxed font-light text-[15px]">
            Have a special occasion? Want to customise a hamper? Reach out and we&apos;ll make it happen.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-3xl mx-auto">
          {contactMethods.map((m) => (
            <a
              key={m.label}
              href={m.href}
              target={m.newTab ? "_blank" : undefined}
              rel={m.newTab ? "noopener noreferrer" : undefined}
              className={`card-premium group flex flex-col items-center text-center p-8 rounded-3xl bg-gradient-to-b ${m.color} border ${m.border} transition-all duration-500`}
            >
              <div className={`w-14 h-14 rounded-2xl ${m.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                {m.icon}
              </div>
              <p className="text-[11px] font-medium tracking-[0.18em] text-brown-400 uppercase mb-1.5">{m.label}</p>
              <p className="text-sm font-semibold text-brown-900">{m.value}</p>
            </a>
          ))}
        </div>

        {/* Location strip */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2.5 bg-cream-dark/60 border border-brown-200/40 rounded-full px-5 py-2.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-sm font-light text-brown-500">Bhilad, Vapi — Gujarat, India</span>
          </div>
        </div>
      </div>
    </section>
  );
}
