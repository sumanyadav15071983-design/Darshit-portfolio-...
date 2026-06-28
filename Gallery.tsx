/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Grid, Eye, Compass, User, Sparkles } from "lucide-react";
import { ARTWORKS_DATA } from "../data";
import { Artwork } from "../types";

interface GalleryProps {
  onSelectArtwork: (artwork: Artwork) => void;
  onInquireArtwork: (artworkName: string) => void;
}

type CategoryFilter = "All" | "Face Portrait" | "Mandala Art" | "Devotional Painting" | "Custom Painting";

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Face Portrait",
  "Mandala Art",
  "Devotional Painting",
  "Custom Painting"
];

export default function Gallery({ onSelectArtwork, onInquireArtwork }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredArtworks = activeCategory === "All"
    ? ARTWORKS_DATA
    : ARTWORKS_DATA.filter(art => art.category === activeCategory);

  return (
    <section 
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white" 
      id="portfolio-section"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-art-gold/20">
          <div className="space-y-3 text-left">
            <span className="text-xs uppercase tracking-widest text-art-gold font-sans font-black block">National Archives</span>
            <h3 className="font-serif text-3xl md:text-4xl text-art-charcoal font-medium tracking-tight">
              Featured Commissions
            </h3>
            <p className="font-sans text-[13px] text-art-charcoal/60 leading-relaxed max-w-md">
              A private catalog of bespoke creations crafted for discerning patrons. Click any canvas frame to view deep technical mediums and the spiritual sadhana behind its inception.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-art-charcoal/40 bg-art-beige/30 border border-art-gold/15 px-3 py-1.5 w-fit">
            <Grid size={14} className="text-art-gold" />
            <span>{filteredArtworks.length} Masterpieces Documented</span>
          </div>
        </div>

        {/* Category Pill Switcher (Minimalist Museum Slab Style) */}
        <div className="flex flex-wrap items-center justify-start gap-2 overflow-x-auto pb-4">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 font-serif text-xs md:text-[13px] tracking-wide transition-all duration-300 shrink-0 uppercase cursor-pointer border ${
                  isActive
                    ? "bg-art-coffee border-art-coffee text-white font-semibold"
                    : "bg-white border-art-gold/15 text-art-charcoal/70 hover:border-art-charcoal hover:text-art-charcoal"
                }`}
                id={`filter-cat-btn-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Art Cards Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {filteredArtworks.length > 0 ? (
            filteredArtworks.map((art) => (
              <div
                key={art.id}
                onClick={() => onSelectArtwork(art)}
                className="group bg-white p-4 border border-art-gold/20 hover:border-art-gold transition-all duration-500 cursor-pointer flex flex-col justify-between hover:shadow-2xl relative"
                id={`artwork-card-${art.id}`}
              >
                {/* Image Frame block */}
                <div className="space-y-4">
                  <div className="overflow-hidden relative bg-art-beige aspect-square border border-art-gold/10">
                    <img
                      src={art.imageUrl}
                      alt={art.name}
                      className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      id={`artwork-card-img-${art.id}`}
                    />
                    
                    {/* Hover visual museum overlay */}
                    <div className="absolute inset-0 bg-art-coffee/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="p-3 bg-white text-art-coffee rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        <Eye size={18} />
                      </span>
                    </div>

                    {/* Category overlay label */}
                    <div className="absolute top-2 left-2 px-2.5 py-1 bg-white/95 text-[9px] uppercase font-mono tracking-widest font-bold text-art-dark-gold border border-art-gold/20 flex items-center gap-1 shadow-sm">
                      <Sparkles size={10} className="text-art-gold animate-pulse" />
                      {art.category}
                    </div>
                  </div>

                  {/* Descriptive Plaque Typographies */}
                  <div className="space-y-3.5 text-left pt-1">
                    <div>
                      <h4 
                        className="font-serif text-lg md:text-xl text-art-charcoal group-hover:text-art-dark-gold transition-colors leading-snug font-medium line-clamp-1"
                        id={`artwork-card-title-${art.id}`}
                      >
                        {art.name}
                      </h4>
                      
                      {/* Patron / Client Callout Badge */}
                      <span className="inline-flex items-center gap-1.5 font-sans font-semibold text-[11px] text-art-walnut tracking-wider mt-1.5 uppercase bg-art-gold-light px-2.5 py-1 border border-art-gold/15">
                        <User size={10} className="text-art-dark-gold" />
                        Patron: {art.clientName || "Direct Commission"}
                      </span>
                    </div>

                    {/* Short Description */}
                    <p className="font-sans text-[12px] text-art-charcoal/60 leading-relaxed font-light line-clamp-2">
                      {art.story}
                    </p>
                    
                    {/* Tiny specs line */}
                    <div className="flex flex-col font-sans text-[11px] text-art-charcoal/40 pt-1 border-t border-art-gold/10 font-mono">
                      <span className="truncate italic font-sans">{art.medium}</span>
                      <span className="mt-0.5 tracking-wider uppercase text-[10px] text-art-dark-gold font-bold">{art.dimensions} &bull; {art.year}</span>
                    </div>
                  </div>
                </div>

                {/* Card footer block */}
                <div className="mt-5 pt-3 border-t border-art-gold/10 flex items-center justify-between text-xs font-serif text-art-dark-gold font-semibold">
                  <span className="group-hover:underline group-hover:text-art-charcoal transition-all">Review Sadhana & Details</span>
                  <Compass size={14} className="text-art-gold group-hover:rotate-45 transition-transform duration-300" />
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center space-y-4" id="gallery-empty-state">
              <p className="font-artistic italic text-lg text-art-charcoal/40">No pieces currently cataloged under this category.</p>
              <button
                onClick={() => setActiveCategory("All")}
                className="px-4 py-2 border border-art-charcoal/20 text-xs font-serif tracking-wide uppercase hover:bg-white"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
