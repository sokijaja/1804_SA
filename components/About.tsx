import Image from "next/image";

const stats = [
  { value: "5★", label: "Guest Rating" },
  { value: "24/7", label: "Concierge" },
  { value: "10+", label: "Years of Excellence" },
  { value: "100%", label: "Serviced" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      {/* Frosted glass container */}
      <div className="max-w-7xl mx-auto">
        <div className="bg-black/40 backdrop-blur-md border border-[#C9A84C]/20 p-8 md:p-14">
          <div className="grid md:grid-cols-2 gap-14 items-stretch">

            {/* Left — portrait image with stats overlay */}
            <div className="relative min-h-[480px] overflow-hidden border border-[#C9A84C]/20">
              <Image
                src="/image_portrait.jpg"
                alt="1804 Suites interior"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/30" />

              {/* Stats grid pinned to bottom */}
              <div className="absolute bottom-0 left-0 right-0 grid grid-cols-2">
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={`bg-black/55 backdrop-blur-sm p-5 flex flex-col gap-1 border-[#C9A84C]/25
                      ${i % 2 === 0 ? "border-r" : ""}
                      ${i < 2 ? "border-b" : ""}
                      border`}
                  >
                    <span
                      className="text-[#C9A84C] text-3xl leading-none"
                      style={{ fontFamily: "'Libre Caslon Display', serif" }}
                    >
                      {s.value}
                    </span>
                    <span
                      className="text-white/55 text-[9px] tracking-[0.3em] uppercase"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — text */}
            <div className="flex flex-col justify-center gap-6">
              <p
                className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Our Story
              </p>
              <h2
                className="text-white text-4xl md:text-5xl leading-tight"
                style={{ fontFamily: "'Libre Caslon Display', serif" }}
              >
                A New Standard <br />
                in Refined Living
              </h2>
              <div className="w-16 h-[3px] bg-[#C9A84C]" />
              <p
                className="text-white/65 text-base leading-relaxed"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Named for the year that marked a turning point in history, 1804
                Suites &amp; Apartments draws its identity from legacy, precision,
                and timeless elegance. Each space is designed to feel both grand
                and intimate — a home away from home for executives, families,
                and long-stay guests.
              </p>
              <p
                className="text-white/65 text-base leading-relaxed"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Our team is committed to anticipating every need so your stay is
                seamless from arrival to departure.
              </p>
              <a
                href="#contact"
                className="self-start text-xs tracking-[0.3em] uppercase px-8 py-4 border border-[#C9A84C] text-[#C9A84C] font-semibold hover:bg-[#C9A84C] hover:text-[#1A1A1A] transition-colors duration-200 mt-2"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Get in Touch
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
