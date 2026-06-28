/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sparkles, Award, ShieldCheck, Heart, CircleDot, Eye } from "lucide-react";

interface MediumDetail {
  title: string;
  category: string;
  image: string;
  materials: string[];
  hours: number;
  description: string;
}

const MASTER_MEDIUMS: MediumDetail[] = [
  {
    title: "Siddha Shrinathji Pichwai",
    category: "Devotional Art",
    image: "/src/assets/images/shrinathji_art_1780887623965.png",
    materials: ["24K Gold Leaf", "Natural Resins", "Indigo & Ochre Mineral Pigments"],
    hours: 74,
    description: "Traditional Haveli-style Pichwai composition utilizing pure gold gilding on fine organic cotton backing."
  },
  {
    title: "Chakra Yantra Mandala",
    category: "Mandala Symmetries",
    image: "/src/assets/images/yantra_mandala_1780887638545.png",
    materials: ["Charcoal Dust Base", "Gold Dust Pen", "Acre Fine Canvas Slabs"],
    hours: 48,
    description: "Symmetry mandala based on traditional 12-fold geometric parameters for home sanctums."
  },
  {
    title: "Mayur Peacock Lippan Art",
    category: "Lippan Clay-Mirror",
    image: "/src/assets/images/peacock_lippan_1780887652688.png",
    materials: ["Fine Mud-Clay Relief", "Shaped Spherical Mirrors", "Kiln Dry Support Board"],
    hours: 62,
    description: "Highly intricate clay relief and embedded glass-mirror arrays replicating regional Kutch sanctuary motifs."
  }
];

export default function About() {
  const [selectedMediumIdx, setSelectedMediumIdx] = useState<number>(0);
  const currentMedium = MASTER_MEDIUMS[selectedMediumIdx];

  return (
    <section 
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-art-ivory border-t border-b border-art-gold/20" 
      id="about-section"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Premium Interactive Masterpieces Medium Exhibit */}
        <div className="lg:col-span-5 flex flex-col items-center">
          
          <div className="relative p-4 bg-art-coffee border border-art-gold shadow-2xl max-w-sm w-full group overflow-hidden" id="about-portrait-frame">
            {/* Visual decorative gold leaf corners */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-art-gold pointer-events-none" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-art-gold pointer-events-none" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-art-gold pointer-events-none" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-art-gold pointer-events-none" />

            {/* Title above image */}
            <div className="text-center pb-2 border-b border-art-gold/20 mb-3">
              <span className="text-[10px] font-mono tracking-widest text-art-gold uppercase font-bold block">
                Active Material Exhibit
              </span>
            </div>

            {/* Core masterwork image */}
            <div className="bg-art-charcoal overflow-hidden aspect-[3/4] relative border border-art-gold/15">
              <img 
                src={currentMedium.image}
                alt={currentMedium.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                id="about-exhibit-img"
              />
              {/* Dynamic tag overlay */}
              <div className="absolute bottom-3 left-3 bg-art-charcoal/90 px-2.5 py-1 text-[9px] font-mono tracking-widest text-art-gold border border-art-gold/30 uppercase">
                {currentMedium.category}
              </div>
            </div>

            {/* Interactive selector dots */}
            <div className="flex justify-center gap-2 mt-4">
              {MASTER_MEDIUMS.map((med, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedMediumIdx(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    selectedMediumIdx === idx
                      ? "bg-art-gold scale-125 border border-white"
                      : "bg-art-gold/30 hover:bg-art-gold/60"
                  }`}
                  aria-label={`Select ${med.title}`}
                />
              ))}
            </div>

            {/* Integrated Dynamic material profile */}
            <div className="mt-3 pt-3 border-t border-art-gold/30 text-left font-sans text-xs">
              <p className="font-serif font-semibold text-art-gold tracking-wide leading-none text-center">
                {currentMedium.title}
              </p>
              
              <div className="grid grid-cols-2 gap-2 mt-3 text-[10px] bg-black/20 p-2 border border-art-gold/10 font-mono text-art-beige/80">
                <div>
                  <span className="text-art-gold font-bold block uppercase text-[8px]">HAND SADHANĀ:</span>
                  <span>{currentMedium.hours} Hours Meticulous Work</span>
                </div>
                <div>
                  <span className="text-art-gold font-bold block uppercase text-[8px]">RAW COMPOSITION:</span>
                  <span className="line-clamp-1">{currentMedium.materials[0]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core artistic covenant card below */}
          <div className="mt-6 border border-art-gold/15 bg-white p-5 max-w-sm w-full text-center space-y-2">
            <span className="text-[#a68042] inline-block"><Sparkles size={16} /></span>
            <p className="font-serif italic text-xs text-art-charcoal/80 leading-relaxed">
              "Every single line of a mandala, every graphite grain of a portrait, or leaf of gold is placed in silence and devotion."
            </p>
          </div>

        </div>

        {/* Right Column: Narrative Storytelling (Anti-Resume, Pure Artisanal Pilgrimage) */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-art-gold font-sans font-black block">The Sadhana Cycle</span>
            <h3 className="font-serif text-3xl md:text-5xl text-art-charcoal font-medium tracking-tight leading-none font-bold">
              An Artistic Journey
            </h3>
            <p className="font-serif italic text-md text-[#a68042] font-semibold">
              Darshit Yadav: Artist, Creator, Founder of Vedic Canvas Studio
            </p>
            <div className="w-16 h-px bg-art-gold mt-4" />
          </div>

          {/* Narrative description */}
          <div className="space-y-6 font-sans text-xs md:text-sm text-art-charcoal/80 leading-relaxed font-light">
            <p>
              Growing up with an innate vision for sacred spaces and geometric symmetries, 
              <strong> Darshit Yadav</strong> has dedicated his creative life to the visual and spiritual heritage of traditional art. Recognizing that custom masterworks should serve as tranquil focal anchors, he founded 
              <strong> Vedic Canvas Studio</strong> to connect spiritual seekings with material, high-end fine art execution.
            </p>
            <p>
              His creative horizons span deep, highly realistic <strong>portrait work</strong>, intricate mathematical <strong>mandala art</strong> referencing fine symmetries, and traditional <strong>devotional artwork</strong> like Pichwai compositions and Pichwai-inspired clay-and-mirror Lippan installations. Drawing equal inspiration from 
              <em> classical Indian aesthetics</em> and <em>contemporary architectural requirements</em>, Darshit harmonizes age-old temple icons with minimalist modern layouts.
            </p>
            <p>
              Darshit’s approach is defined by an absolute, slow-paced <strong>attention to detail</strong>. Eschewing automated tools and mass prints, he works meticulously by hand—hand-blending natural minerals, shaping custom clay ornaments, placing tiny glass mirror scales, and layering authentic 24K gold leaves. Every canvas is a meditation, transferring hours of continuous patience directly into the home of his patrons.
            </p>
          </div>

          {/* Pillars of the Studio */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-art-gold/15">
            
            <div className="flex gap-3">
              <span className="p-2.5 bg-art-coffee text-art-gold rounded-xs shrink-0 self-start">
                <Award size={16} />
              </span>
              <div className="space-y-1">
                <h5 className="font-serif text-sm font-semibold tracking-wide text-art-charcoal font-bold">
                  Meticulous Devotion & Care
                </h5>
                <p className="font-sans text-[11px] text-art-charcoal/60 leading-normal">
                  Dedicating forty to eighty hours to each customized portfolio script, prioritizing exquisite symmetry and depth.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="p-2.5 bg-art-coffee text-art-gold rounded-xs shrink-0 self-start">
                <ShieldCheck size={16} />
              </span>
              <div className="space-y-1">
                <h5 className="font-serif text-sm font-semibold tracking-wide text-art-charcoal font-bold">
                  Covenanted Sourcing
                </h5>
                <p className="font-sans text-[11px] text-art-charcoal/60 leading-normal">
                  Directing the custom curation of organic pigments, fine resins, real gold, and kiln-dried walnut supports.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="p-2.5 bg-art-coffee text-art-gold rounded-xs shrink-0 self-start">
                <Heart size={16} />
              </span>
              <div className="space-y-1">
                <h5 className="font-serif text-sm font-semibold tracking-wide text-art-charcoal font-bold">
                  Tailored Commissions
                </h5>
                <p className="font-sans text-[11px] text-art-charcoal/60 leading-normal">
                  Working closely with patrons to capture their temple proportions, devotional themes, and spacial light.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="p-2.5 bg-art-coffee text-art-gold rounded-xs shrink-0 self-start">
                <CircleDot size={16} />
              </span>
              <div className="space-y-1">
                <h5 className="font-serif text-sm font-semibold tracking-wide text-art-charcoal font-bold">
                  Heritage Refinement
                </h5>
                <p className="font-sans text-[11px] text-art-charcoal/60 leading-normal">
                  Synthesizing classical icons with clean geometry and high contrast layouts suited for luxury contemporary entryways.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
