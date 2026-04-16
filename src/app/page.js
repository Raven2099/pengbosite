import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import WhatWeDo from "./components/WhatWeDo";
import Solutions from "./components/Solutions";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <main className="bg-[#0B0F1A] text-white">
      <Navbar />
      <Hero />
      <WhatWeDo />
      <Solutions />
      <Contact />
      <Footer />
    </main>
  );
}