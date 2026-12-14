const placeholders = [
  { label: "Lobby", span: "col-span-2 row-span-2" },
  { label: "Classic Suite", span: "" },
  { label: "Kitchen", span: "" },
  { label: "Executive Apartment", span: "" },
  { label: "Penthouse", span: "" },
  { label: "Bathroom", span: "" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[#1A1A1A] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <p
            className="font-primary text-[#C9A84C] text-xs tracking-[0.5em] uppercase"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Visual Tour
          </p>
          <h2
            className="font-display text-white text-4xl md:text-5xl"
            style={{ fontFamily: "'Libre Caslon Display', serif" }}
          >
            Gallery
          </h2>
          <div className="w-16 h-[3px] bg-[#C9A84C]" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[520px]">
          {placeholders.map((p, i) => (
            <div
              key={i}
              className={`relative bg-[#111111] border border-[#C9A84C]/20 flex items-center justify-center overflow-hidden group ${p.span}`}
            >
              {/* Placeholder visual */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/5 to-transparent" />
              <span
                className="font-display text-[#C9A84C]/15 text-5xl select-none"
                style={{ fontFamily: "'Libre Caslon Display', serif" }}
              >
                1804
              </span>
              {/* Label overlay */}
              <div className="absolute inset-0 bg-[#1A1A1A]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span
                  className="font-primary text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {p.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p
          className="font-primary text-center text-white/30 text-xs tracking-widest uppercase mt-6"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Photography coming soon — place your images here
        </p>
      </div>
    </section>
  );
}
