const amenities = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="square" strokeLinejoin="miter" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Fully Furnished",
    desc: "Premium furniture, quality linens, and thoughtful décor in every suite.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="square" strokeLinejoin="miter" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>
    ),
    title: "High-Speed Wi-Fi",
    desc: "Fibre-grade internet throughout the property — perfect for work and streaming.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="square" strokeLinejoin="miter" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.293 1.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "In-Room Dining",
    desc: "Order from our curated menu, delivered directly to your suite any time of day.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="square" strokeLinejoin="miter" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "24/7 Security",
    desc: "Round-the-clock security personnel and CCTV for complete peace of mind.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="square" strokeLinejoin="miter" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: "Concierge Service",
    desc: "Our dedicated team is on hand to arrange transport, reservations, and more.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="square" strokeLinejoin="miter" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
      </svg>
    ),
    title: "Housekeeping",
    desc: "Daily housekeeping keeps your space immaculate throughout your stay.",
  },
];

export default function Amenities() {
  return (
    <section id="amenities" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section header — frosted pill */}
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <p
            className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            What We Offer
          </p>
          <h2
            className="text-white text-4xl md:text-5xl"
            style={{ fontFamily: "'Libre Caslon Display', serif" }}
          >
            Amenities &amp; Services
          </h2>
          <div className="w-16 h-[3px] bg-[#C9A84C]" />
        </div>

        {/* Frosted grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#C9A84C]/15 border border-[#C9A84C]/15">
          {amenities.map((a) => (
            <div
              key={a.title}
              className="bg-black/40 backdrop-blur-md p-8 flex flex-col gap-4 hover:bg-black/60 group transition-colors duration-300"
            >
              <div className="text-[#C9A84C]">{a.icon}</div>
              <h3
                className="text-white font-semibold text-base tracking-wide"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {a.title}
              </h3>
              <p
                className="text-white/50 group-hover:text-white/65 text-sm leading-relaxed transition-colors duration-300"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {a.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
