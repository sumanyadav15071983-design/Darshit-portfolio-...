/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Compass, Sparkles, User, Palette, Eye, ShieldCheck, Mail, ArrowUp } from "lucide-react";
import Hero from "./components/Hero";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import CommissionProcess from "./components/CommissionProcess";
import TrackingSection from "./components/TrackingSection";
import Contact from "./components/Contact";
import ArtworkModal from "./components/ArtworkModal";
import { Artwork } from "./types";

export default function App() {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [inquiryArtworkName, setInquiryArtworkName] = useState<string>("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor screen scrolls to add backdrop styles to header and show scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (window.scrollY > 600) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // height of our fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleArtworkInquiry = (artworkName: string) => {
    setSelectedArtwork(null); // Close modal
    setInquiryArtworkName(artworkName); // Inject artwork title context
    
    // Slight timeout to let modal close before scrolling
    setTimeout(() => {
      handleScrollToSection("contact-section");
    }, 200);
  };

  return (
    <div className="min-h-screen bg-art-ivory font-sans relative" id="app-viewport-root">
      
      {/* 1. Global Exquisite Fine-Art Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
          isScrolled 
            ? "bg-white/95 backdrop-blur-md shadow-xs border-art-gold/20 py-3" 
            : "bg-transparent border-transparent py-5"
        }`}
        id="global-sticky-header"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo Brand Frame */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-left group cursor-pointer focus:outline-none"
            id="brand-logo-btn"
          >
            <span className="font-serif text-sm md:text-base font-bold tracking-[0.25em] text-art-charcoal uppercase leading-none block group-hover:text-art-dark-gold transition-colors">
              DARSHIT YADAV
            </span>
            <span className="text-[9px] md:text-[10px] font-mono tracking-widest text-art-dark-gold uppercase font-bold block mt-0.5">
              Vedic Canvas Studio
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[11px] font-mono tracking-widest uppercase text-art-charcoal/70">
            <button 
              onClick={() => handleScrollToSection("about-section")} 
              className="hover:text-art-dark-gold hover:font-bold transition-all flex items-center gap-1 cursor-pointer"
              id="nav-link-about"
            >
              <User size={12} />
              Biography
            </button>
            <button 
              onClick={() => handleScrollToSection("portfolio-section")} 
              className="hover:text-art-dark-gold hover:font-bold transition-all flex items-center gap-1 cursor-pointer"
              id="nav-link-collections"
            >
              <Palette size={12} />
              Featured Gallery
            </button>
            <button 
              onClick={() => handleScrollToSection("process-section")} 
              className="hover:text-art-dark-gold hover:font-bold transition-all flex items-center gap-1 cursor-pointer"
              id="nav-link-process"
            >
              <Sparkles size={12} />
              Sadhana Cycle
            </button>
            <button 
              onClick={() => handleScrollToSection("tracking-section")} 
              className="hover:text-art-dark-gold hover:font-bold transition-all flex items-center gap-1 cursor-pointer"
              id="nav-link-tracking"
            >
              <ShieldCheck size={12} />
              Tracking Hub
            </button>
            <button 
              onClick={() => handleScrollToSection("contact-section")} 
              className="hover:text-art-dark-gold hover:font-bold transition-all flex items-center gap-1 cursor-pointer"
              id="nav-link-contact"
            >
              <Mail size={12} />
              Commission
            </button>
          </nav>

          {/* Right Header Controls CTA block */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleScrollToSection("contact-section")}
              className="px-4 py-2 bg-art-charcoal hover:bg-art-dark-gold border border-art-charcoal hover:border-art-dark-gold text-art-beige hover:text-white text-[10px] font-sans font-semibold uppercase tracking-widest transition-all cursor-pointer"
              id="header-cta-btn"
            >
              Commission Art
            </button>
          </div>

        </div>
      </header>

      {/* 2. Page Content Layout */}
      <main className="space-y-0" id="main-content-flow">
        
        {/* Hero Landing */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* Biography Block */}
        <About />

        {/* Gallery Collections */}
        <Gallery 
          onSelectArtwork={setSelectedArtwork} 
          onInquireArtwork={handleArtworkInquiry} 
        />

        {/* Testimonials & Artistic Statement quotation spacer */}
        <Testimonials />

        {/* Six Stages Sadhana Process */}
        <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white" id="process-section">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs uppercase tracking-widest text-art-dark-gold font-sans font-black">Creation Path</span>
              <h3 className="font-serif text-3xl md:text-4xl text-art-charcoal font-medium tracking-tight">
                An Orderly Sadhana
              </h3>
              <p className="font-sans text-[13px] text-art-charcoal/60 leading-relaxed max-w-md mx-auto">
                Fine arts demand extreme structural transparency and patience. We discuss, refine, draft, create, and deliver every canvas with disciplined care.
              </p>
            </div>

            <CommissionProcess />
          </div>
        </section>

        {/* Professional Tracking System Gateway */}
        <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white border-t border-b border-art-gold/15 animate-fadeIn" id="tracking-section">
          <div className="max-w-7xl mx-auto space-y-10">
            <TrackingSection aria-labelledby="tracking-heading" />
          </div>
        </section>

        {/* Commission inquiries Contact Form Desk */}
        <Contact 
          initialArtworkName={inquiryArtworkName} 
          onInquirySubmitted={() => setInquiryArtworkName("")} 
        />

      </main>

      {/* 3. Luxury Artisanal Footer (adheres to explicit requested format) */}
      <footer className="bg-art-coffee text-art-beige py-16 px-6 md:px-12 lg:px-20 border-t border-art-gold/30 relative overflow-hidden" id="global-footer">
        
        {/* Subtle decorative background graphic */}
        <div className="absolute bottom-[-100px] left-[-100px] w-80 h-80 rounded-full border border-art-gold/5 pointer-events-none flex items-center justify-center">
          <div className="w-56 h-56 rounded-full border border-art-gold/5" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start border-b border-art-gold/15 pb-10">
            
            <div className="md:col-span-6 space-y-4">
              <h4 className="font-serif text-xl md:text-2xl font-bold tracking-[0.25em] text-art-gold uppercase">
                DARSHIT YADAV
              </h4>
              <p className="font-sans font-semibold text-xs tracking-widest text-white/80 uppercase">
                Artist &bull; Creator &bull; Founder
              </p>
              
              {/* Luxury descriptive narrative */}
              <p className="font-serif italic text-xs text-art-beige/60 leading-relaxed max-w-md">
                "Tradition Crafted Into Timeless Art"
              </p>
            </div>

            {/* Direct Studio Location / Contact Parameters Plaque */}
            <div className="md:col-span-6 md:text-right space-y-4">
              <span className="text-[11px] font-mono tracking-[0.25em] text-art-gold uppercase font-bold block">
                Vedic Canvas Studio
              </span>
              <div className="space-y-1.5 font-sans text-xs text-art-beige/80">
                <p>Phone: <a href="tel:9621100991" className="hover:text-art-gold transition-colors font-mono tracking-wide font-semibold">9621100991</a></p>
                <p>Email: <a href="mailto:sumanyadav15071983@gmail.com" className="hover:text-art-gold transition-colors underline select-all font-light">sumanyadav15071983@gmail.com</a></p>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-sans text-[10px] tracking-wider text-art-beige/40">
              AUTHENTIC CREATIONS &bull; ESTABLISHED PRIVATELY &bull; DISPATCHED GLOBALLY
            </p>
            <p className="text-[10px] font-mono tracking-wider text-art-beige/30">
              &copy; 2026 &bull; Vedic Canvas Studio &bull; All Rights Reserved
            </p>
          </div>

        </div>
      </footer>

      {/* 4. Lightbox Details Modal Container */}
      <ArtworkModal
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
        onInquire={handleArtworkInquiry}
      />

      {/* 5. Return to Top Sticky Button (Anti-AI-Slop pristine button) */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 bg-art-coffee hover:bg-art-dark-gold text-art-gold hover:text-white p-3 border border-art-gold/30 hover:border-white shadow-2xl transition-all duration-300 cursor-pointer animate-fadeIn"
          aria-label="Scroll back to top"
          id="scroll-to-top-btn"
        >
          <ArrowUp size={16} />
        </button>
      )}

    </div>
  );
}
