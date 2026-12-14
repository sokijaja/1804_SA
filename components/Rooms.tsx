const rooms = [
  {
    name: "Classic Suite",
    size: "45 m²",
    guests: "2 Guests",
    description:
      "Elegantly appointed with a king bed, en-suite bathroom, and a dedicated workspace. Ideal for business travellers and couples.",
    features: ["King Bed", "En-Suite Bath", "City View", "Workspace"],
    tag: "Most Popular",
  },
  {
    name: "Executive Apartment",
    size: "75 m²",
    guests: "2–4 Guests",
    description:
      "A fully furnished one-bedroom apartment with a separate living area, full kitchen, and premium finishings throughout.",
    features: ["Full Kitchen", "Living Room", "Washer/Dryer", "Smart TV"],
    tag: "Best Value",
  },
  {
    name: "Penthouse Suite",
    size: "120 m²",
    guests: "Up to 6",
    description:
      "Our flagship residence. Two bedrooms, a private terrace, butler service, and panoramic views — the pinnacle of 1804 living.",
    features: ["2 Bedrooms", "Private Terrace", "Butler Service", "Panoramic View"],
    tag: "Premium",
  },
];

export default function Rooms() {
  return (
    <section id="rooms" className="bg-[#1A1A1A] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <p
            className="font-primary text-[#C9A84C] text-xs tracking-[0.5em] uppercase"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Accommodations
          </p>
          <h2
            className="font-display text-white text-4xl md:text-5xl"
            style={{ fontFamily: "'Libre Caslon Display', serif" }}
          >
            Our Rooms &amp; Suites
          </h2>
          <div className="w-16 h-[3px] bg-[#C9A84C]" />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <div
              key={room.name}
              className="relative bg-[#111111] border border-[#C9A84C]/20 flex flex-col hover:border-[#C9A84C]/60 transition-colors duration-300 group"
            >
              {/* Placeholder image */}
              <div className="relative h-56 bg-[#0d0d0d] overflow-hidden flex items-center justify-center border-b border-[#C9A84C]/20">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/5 to-transparent" />
                <span
                  className="font-display text-[#C9A84C]/20 text-7xl select-none"
                  style={{ fontFamily: "'Libre Caslon Display', serif" }}
                >
                  1804
                </span>
                {/* Tag */}
                <span
                  className="font-primary absolute top-4 left-0 bg-[#C9A84C] text-[#1A1A1A] text-[10px] tracking-widest uppercase px-4 py-1.5 font-semibold"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {room.tag}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-4 p-6 flex-1">
                <div className="flex justify-between items-start">
                  <h3
                    className="font-display text-white text-2xl"
                    style={{ fontFamily: "'Libre Caslon Display', serif" }}
                  >
                    {room.name}
                  </h3>
                </div>
                <div className="flex gap-4">
                  <span
                    className="font-primary text-[#C9A84C]/80 text-xs tracking-widest uppercase"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {room.size}
                  </span>
                  <span className="text-[#C9A84C]/30">|</span>
                  <span
                    className="font-primary text-[#C9A84C]/80 text-xs tracking-widest uppercase"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {room.guests}
                  </span>
                </div>
                <p
                  className="font-primary text-white/50 text-sm leading-relaxed"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {room.description}
                </p>
                {/* Features */}
                <ul className="flex flex-wrap gap-2 mt-auto pt-2">
                  {room.features.map((f) => (
                    <li
                      key={f}
                      className="font-primary text-[10px] tracking-widest uppercase text-[#C9A84C] border border-[#C9A84C]/30 px-3 py-1"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="p-6 pt-0">
                <a
                  href="#contact"
                  className="font-primary block text-center text-sm tracking-widest uppercase px-6 py-3 bg-[#C9A84C] text-[#1A1A1A] font-semibold hover:bg-[#E2C97E] transition-colors duration-200"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Enquire
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
