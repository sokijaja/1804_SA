"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    roomType: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappNumber = "2348000000000"; // Replace with actual number
    const text = encodeURIComponent(
      `*New Booking Enquiry — 1804 Suites*\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCheck-in: ${form.checkIn}\nCheck-out: ${form.checkOut}\nRoom Type: ${form.roomType}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
  };

  const inputClass =
    "w-full bg-white/5 border border-[#C9A84C]/20 text-white placeholder-white/25 px-4 py-3 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors duration-200 backdrop-blur-sm";

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-black/40 backdrop-blur-md border border-[#C9A84C]/20 p-8 md:p-14">
          <div className="grid md:grid-cols-2 gap-14">

            {/* Info side */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <p
                  className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Reservations
                </p>
                <h2
                  className="text-white text-4xl md:text-5xl leading-tight"
                  style={{ fontFamily: "'Libre Caslon Display', serif" }}
                >
                  Plan Your <br />
                  Stay With Us
                </h2>
                <div className="w-16 h-[3px] bg-[#C9A84C]" />
              </div>

              <p
                className="text-white/60 text-sm leading-relaxed"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Fill in the form and we will get back to you within the hour. For
                immediate assistance, reach us directly on WhatsApp.
              </p>

              {/* Contact details */}
              <div className="flex flex-col gap-5">
                {[
                  { label: "Address", value: "1804 Suites & Apartments, [Your Address], Nigeria" },
                  { label: "Phone / WhatsApp", value: "+234 800 000 0000" },
                  { label: "Email", value: "hello@1804suites.com" },
                  { label: "Check-in / Out", value: "2:00 PM / 12:00 PM" },
                ].map((d) => (
                  <div
                    key={d.label}
                    className="flex flex-col gap-1 border-b border-[#C9A84C]/15 pb-4"
                  >
                    <span
                      className="text-[#C9A84C] text-[10px] tracking-[0.4em] uppercase"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {d.label}
                    </span>
                    <span
                      className="text-white/70 text-sm"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {d.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form side */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-white/40 text-[10px] tracking-widest uppercase"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Full Name
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className={inputClass}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-white/40 text-[10px] tracking-widest uppercase"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@email.com"
                    className={inputClass}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-white/40 text-[10px] tracking-widest uppercase"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Phone
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+234 ..."
                    className={inputClass}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-white/40 text-[10px] tracking-widest uppercase"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Room Type
                  </label>
                  <select
                    name="roomType"
                    value={form.roomType}
                    onChange={handleChange}
                    className={inputClass}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    <option value="" className="bg-[#1a1a1a]">Select room type</option>
                    <option value="Classic Suite" className="bg-[#1a1a1a]">Classic Suite</option>
                    <option value="Executive Apartment" className="bg-[#1a1a1a]">Executive Apartment</option>
                    <option value="Penthouse Suite" className="bg-[#1a1a1a]">Penthouse Suite</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-white/40 text-[10px] tracking-widest uppercase"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Check-In Date
                  </label>
                  <input
                    name="checkIn"
                    type="date"
                    value={form.checkIn}
                    onChange={handleChange}
                    className={inputClass + " [color-scheme:dark]"}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-white/40 text-[10px] tracking-widest uppercase"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Check-Out Date
                  </label>
                  <input
                    name="checkOut"
                    type="date"
                    value={form.checkOut}
                    onChange={handleChange}
                    className={inputClass + " [color-scheme:dark]"}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  className="text-white/40 text-[10px] tracking-widest uppercase"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Any special requests or questions..."
                  className={inputClass + " resize-none"}
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                />
              </div>

              <button
                type="submit"
                className="text-xs tracking-[0.3em] uppercase px-6 py-4 bg-[#C9A84C] text-[#1A1A1A] font-semibold hover:bg-[#E2C97E] transition-colors duration-200 mt-2"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Send via WhatsApp
              </button>

              <p
                className="text-white/25 text-[10px] text-center tracking-wide"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Your enquiry will open in WhatsApp with all details pre-filled.
              </p>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
}
