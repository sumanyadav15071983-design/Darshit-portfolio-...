/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Quote, Sparkles, MapPin, Feather } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section 
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white border-t border-b border-art-gold/15" 
      id="testimonials-section"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-art-dark-gold font-sans font-black">Voiced Devotion</span>
          <h3 className="font-serif text-3xl md:text-4xl text-art-charcoal font-medium tracking-tight">
            Collector Chronicles
          </h3>
          <p className="font-sans text-[13px] text-art-charcoal/60 leading-relaxed max-w-sm mx-auto">
            Reflections from patrons who have integrated Darshit Yadav's masterworks and clay-mirror installations into their spiritual and residential sanctums.
          </p>
        </div>

        {/* Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {TESTIMONIALS.map((test) => (
            <div 
              key={test.id}
              className="bg-art-beige/25 p-6 md:p-8 border border-art-gold/15 relative flex flex-col justify-between hover:shadow-md transition-all duration-300"
              id={`testimonial-card-${test.id}`}
            >
              {/* Giant elegant background Quote icon */}
              <div className="absolute top-4 right-4 text-art-gold/15 pointer-events-none">
                <Quote size={40} className="stroke-[1]" />
              </div>

              <div className="space-y-6">
                {/* Micro ornament design item */}
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-art-dark-gold" />
                  <span className="w-1 h-px bg-art-gold/30" />
                  <span className="text-[10px] font-mono tracking-widest uppercase text-art-charcoal/30">Verified Collector</span>
                </div>

                {/* Core Testimonial Quote */}
                <p className="font-artistic italic text-[16px] md:text-[17px] text-art-charcoal/80 leading-relaxed tracking-wide">
                  "{test.text}"
                </p>
              </div>

              {/* Author Metadata Frame */}
              <div className="mt-8 pt-6 border-t border-art-gold/15 font-sans space-y-2">
                <div className="flex items-center justify-between">
                  <h5 className="font-serif text-sm font-semibold tracking-wide text-art-charcoal">
                    {test.name}
                  </h5>
                  <span className="text-art-charcoal/40 text-[10px] uppercase font-mono flex items-center gap-1">
                    <MapPin size={10} className="text-art-dark-gold/60 shrink-0" />
                    {test.location}
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 text-[11px] text-art-charcoal/50 leading-none">
                  <span>{test.role}</span>
                  <span className="font-serif italic text-art-dark-gold mt-1.5 flex items-center gap-1 text-[11px]">
                    <Feather size={10} />
                    Commission: "{test.artworkName}"
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophical Statement Segment (Anti-AI-Slop Clean Typography) */}
        <div className="max-w-3xl mx-auto pt-16 text-center space-y-4" id="artist-statement-panel">
          <div className="inline-flex justify-center text-art-gold">
            <Sparkles size={20} />
          </div>
          <h4 className="font-serif text-xl md:text-2xl italic tracking-wide text-art-walnut font-semibold leading-relaxed">
            "Art for me is not simply decoration. Every artwork carries emotion, devotion, patience, and a story. Through Vedic Canvas Studio, I aim to create artworks that become meaningful parts of people's lives."
          </h4>
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-art-charcoal/40 pt-2">- Darshit Yadav, Creator Statement</p>
        </div>

      </div>
    </section>
  );
}
