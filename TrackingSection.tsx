/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, ArrowUpRight } from "lucide-react";

export default function TrackingSection() {
  return (
    <div 
      className="bg-art-coffee text-art-ivory p-8 md:p-14 relative overflow-hidden" 
      id="tracking-portal-component"
    >
      {/* Visual branding border lines */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-art-gold via-art-beige to-art-gold" />
      
      {/* Decorative background visual circles */}
      <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full border border-art-gold/10 pointer-events-none" />
      <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full border border-art-gold/5 pointer-events-none" />

      <div className="max-w-3xl mx-auto space-y-8 relative z-10 text-center">
        
        {/* Micro-badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-art-gold/10 border border-art-gold/20">
          <ShieldCheck size={14} className="text-art-gold" />
          <span className="text-[10px] font-sans uppercase font-bold tracking-[0.25em] text-art-gold">
            Verified Studio Trust
          </span>
        </div>

        {/* Header Title */}
        <div className="space-y-4">
          <h3 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-white animate-fadeIn" id="tracking-portal-title">
            Artwork Tracking & Transparency
          </h3>
          <div className="w-12 h-px bg-art-gold mx-auto" />
        </div>

        {/* Explanation of Transparency */}
        <p className="font-sans text-sm md:text-base text-art-ivory/80 leading-relaxed font-light max-w-2xl mx-auto">
          At Vedic Canvas Studio, we believe that the creation of devotional masterworks is a sacred journey of transparency. 
          To honor this connection, every patron receives direct, uncompromised insight into the sadhana and progress of their bespoke commission. Our secure, centralized portal lets you follow the precise milestones of your customized canvas—from initial charcoal geometric division to the delicate application of 24K gold leaves.
        </p>

        {/* CTA Block with the tracking link */}
        <div className="pt-4">
          <a
            href="https://vedic-canvas-studio-173082887459.asia-southeast1.run.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-art-gold hover:bg-white text-art-charcoal font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            id="external-tracking-gate-link"
          >
            Access Tracking Portal
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Footnote */}
        <p className="font-mono text-[9px] text-art-ivory/40 tracking-widest uppercase pb-2">
          Requires Secure Access Credentials Sent Via Direct Dispatch
        </p>

      </div>
    </div>
  );
}
