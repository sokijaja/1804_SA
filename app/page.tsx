"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Amenities from "@/components/Amenities";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      {/* All sections below have solid backgrounds so they scroll over the fixed image */}
      <About />
      <Amenities />
      <Contact />
      <Footer />
      <WhatsAppWidget />
    </main>
  );
}
