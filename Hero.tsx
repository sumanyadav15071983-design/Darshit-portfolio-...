/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CornerRightDown, ArrowRight, Paintbrush, Compass, Eye } from "lucide-react";
import SadhanaCanvasSimulator from "./SadhanaCanvasSimulator";

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section 
      className="relative min-h-[92vh] flex items-center bg-art-ivory pt-24 pb-16 px-6 md:px-12 lg:px-20 overflow-hidden" 
      id="hero-section"
    >
      {/* Absolute Decorative Grid Backdrops */}
      <div className="absolute inset-0 bg-[radial-gradient(#cca464_1px,transparent_1px)] [background-size:32px_32px] opacity-15" />
      
      {/* Top golden glowing halo */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-art-gold/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: High-Contrast Fine Art Typography */}
        <div className="lg:col-span-7 space-y-8 text-left animate-fadeIn">
          
          <div className="space-y-4">
            {/* Elegant Sub-Header */}
            <div className="flex items-center gap-2">
              <span className="w-8 h-px bg-art-gold" />
              <p className="text-[10px] font-mono font-bold tracking-[0.3em] text-art-dark-gold uppercase">
                Vedic Canvas Studio
              </p>
            </div>

            {/* Giant display name */}
            <h1 
              className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-art-charcoal tracking-wider leading-none mt-2"
              id="hero-headline"
            >
              DARSHIT <br />
              <span className="font-semibold text-art-walnut">YADAV</span>
            </h1>

            {/* Artistic Badges */}
            <p className="font-serif italic text-lg md:text-xl text-art-dark-gold tracking-wide pt-1">
              Artist &bull; Creator &bull; Founder
            </p>
          </div>

          {/* Inspirational Tagline */}
          <div className="border-l-2 border-art-gold/40 pl-5 max-w-xl">
            <p className="font-artistic italic text-art-earth text-xl md:text-2xl leading-relaxed">
              "Tradition Crafted Into Timeless Art"
            </p>
          </div>

          {/* Call-to-actions buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 max-w-lg">
            <button
              onClick={() => onScrollToSection("portfolio-section")}
              className="px-6 py-4 bg-art-coffee hover:bg-art-dark-gold text-white font-sans tracking-widest text-xs uppercase font-bold transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              id="hero-view-portfolio-btn"
            >
              <Paintbrush size={15} className="text-art-gold transition-transform group-hover:rotate-12" />
              View Gallery
              <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all font-bold" />
            </button>

            <button
              onClick={() => onScrollToSection("contact-section")}
              className="px-6 py-4 bg-white hover:bg-art-beige text-art-charcoal font-sans tracking-widest text-xs uppercase font-semibold border border-art-gold/30 hover:border-art-gold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              id="hero-commission-btn"
            >
              <Compass size={15} className="text-art-dark-gold" />
              Commission Art
            </button>

            <button
              onClick={() => onScrollToSection("tracking-section")}
              className="px-6 py-4 bg-transparent hover:bg-white text-art-charcoal font-mono tracking-widest text-[10px] uppercase border border-dashed border-art-gold/40 hover:border-solid hover:border-art-charcoal transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              id="hero-track-order-btn"
            >
              <Eye size={12} className="text-art-dark-gold" />
              Track Progress
            </button>
          </div>

          {/* Down Scroll Indicator */}
          <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-art-charcoal/40 pt-8">
            <CornerRightDown size={14} className="animate-bounce text-art-gold" />
            <span>Explore Darshit Yadav's Masterworks</span>
          </div>

        </div>

        {/* Right Column: Extraordinary Sadhana Live Interactive Canvas Simulator */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <SadhanaCanvasSimulator />
        </div>

      </div>
    </section>
  );
}
