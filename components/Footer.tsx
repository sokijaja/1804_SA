import Image from "next/image";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative">
      {/* Frosted footer panel */}
      <div className="bg-black/70 backdrop-blur-md border-t border-[#C9A84C]/20 pt-14 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">

            {/* Brand */}
            <div className="flex flex-col gap-4">
              <a href="#" aria-label="1804 Suites & Apartments — Home">
                <Image
                  src="/1804_sa_logo.svg"
                  alt="1804 Suites & Apartments"
                  width={1072}
                  height={591}
                  className="h-10 w-auto opacity-80 hover:opacity-100 transition-opacity duration-200"
                />
              </a>
              <p
                className="text-white/40 text-sm leading-relaxed max-w-xs"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Premium furnished suites and serviced apartments. Where luxury
                meets comfort.
              </p>
            </div>

            {/* Nav */}
            <div className="flex flex-col gap-4">
              <h4
                className="text-[#C9A84C] text-[10px] tracking-[0.4em] uppercase"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Navigation
              </h4>
              <nav className="flex flex-col gap-3">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="text-white/40 hover:text-[#C9A84C] text-xs tracking-[0.25em] uppercase transition-colors duration-200"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4">
              <h4
                className="text-[#C9A84C] text-[10px] tracking-[0.4em] uppercase"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Contact
              </h4>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Phone", val: "+234 800 000 0000" },
                  { label: "Email", val: "hello@1804suites.com" },
                  { label: "Instagram", val: "@1804suites" },
                ].map((c) => (
                  <div key={c.label}>
                    <p
                      className="text-[#C9A84C]/50 text-[10px] tracking-[0.3em] uppercase"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {c.label}
                    </p>
                    <p
                      className="text-white/45 text-sm"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {c.val}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom bar */}
          <div className="border-t border-[#C9A84C]/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p
              className="text-white/20 text-xs tracking-widest"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              © 2025 1804 Suites &amp; Apartments. All rights reserved.
            </p>
            <p
              className="text-white/20 text-xs tracking-widest"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Luxury Hospitality
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
