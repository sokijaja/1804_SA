export default function Hero() {
  return (
    <>
      {/* Fixed background — sits behind everything, never scrolls */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Ken-Burns pan + zoom on the image itself */}
        <div className="hero-bg" />
        {/* Overlay sits still — not part of the animated element */}
        <div className="absolute inset-0 bg-black/65" />
      </div>

      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6"
        aria-label="Welcome to 1804 Suites & Apartments"
      >
        {/* Gold top rule */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-[#C9A84C]" />

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-8">

          {/* ── Animated gold logo ── */}
          {/*
            Technique: the SVG is used as a CSS mask-image on a div that
            contains the animated gradient. The gradient div is fully visible
            only where the SVG has solid pixels, giving the logo a living
            gold-shimmer effect without touching the SVG source file.
          */}
          <div
            className="hero-logo w-56 md:w-72 lg:w-88"
            aria-label="1804 Suites & Apartments"
            role="img"
          />

          {/* Subtitle */}
          <p
            className="text-white/60 text-base md:text-lg max-w-xl leading-relaxed tracking-wide"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Where luxury meets comfort. Premium furnished suites and serviced
            apartments crafted for the discerning traveller.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#about"
              className="text-sm tracking-widest uppercase px-10 py-4 bg-[#C9A84C] text-[#1A1A1A] font-semibold hover:bg-[#E2C97E] transition-colors duration-200"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Discover More
            </a>
            <a
              href="#contact"
              className="text-sm tracking-widest uppercase px-10 py-4 border border-[#C9A84C] text-[#C9A84C] font-semibold hover:bg-[#C9A84C]/10 transition-colors duration-200"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Book a Stay
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span
            className="text-white text-[10px] tracking-[0.3em] uppercase"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Scroll
          </span>
          <div className="w-px h-10 bg-[#C9A84C] animate-pulse" />
        </div>
      </section>
    </>
  );
}
