/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, Calendar, Maximize2, Compass, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Artwork } from "../types";

interface ArtworkModalProps {
  artwork: Artwork | null;
  onClose: () => void;
  onInquire: (artworkName: string) => void;
}

export default function ArtworkModal({ artwork, onClose, onInquire }: ArtworkModalProps) {
  if (!artwork) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-pointer"
          id="modal-backdrop"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-5xl w-full bg-art-beige rounded-none border border-art-gold/30 shadow-2xl overflow-hidden z-10 grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
          id="artwork-modal-container"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-art-charcoal text-art-ivory hover:text-art-gold p-2 transition-all rounded-full z-20 border border-art-gold/20"
            aria-label="Close details"
            id="modal-close-btn"
          >
            <X size={20} />
          </button>

          {/* Left: Artistic Image Frame */}
          <div className="relative bg-black flex items-center justify-center overflow-hidden min-h-[300px] md:h-full group">
            <img
              src={artwork.imageUrl}
              alt={artwork.name}
              className="object-contain w-full h-full max-h-[50vh] md:max-h-[85vh] p-2 transition-transform duration-700 ease-out group-hover:scale-105"
              referrerPolicy="no-referrer"
              id="modal-artwork-img"
            />
            {/* Soft lighting overlay to emphasize canvas texture */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none" />
            <div className="absolute bottom-4 left-4 text-xs font-mono tracking-widest text-art-gold bg-black/50 backdrop-blur-xs px-3 py-1 border border-art-gold/20 flex items-center gap-1.5">
              <Maximize2 size={12} />
              Vedic Canvas Studio Archive
            </div>
          </div>

          {/* Right: Gallery-Inspired Details */}
          <div className="p-6 md:p-10 flex flex-col justify-between overflow-y-auto max-h-[40vh] md:max-h-[90vh]">
            <div className="space-y-6">
              {/* Category tag */}
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-widest text-art-dark-gold font-sans font-semibold inline-block border-b border-art-gold/30 pb-0.5">
                  {artwork.category}
                </span>
              </div>

              {/* Artwork Title */}
              <h3 
                className="font-serif text-3xl md:text-4xl text-art-charcoal font-medium tracking-tight leading-none"
                id="modal-artwork-title"
              >
                {artwork.name}
              </h3>

              {/* Technical Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-art-gold/20 py-4 font-sans text-xs">
                <div className="flex flex-col gap-1">
                  <span className="text-art-charcoal/50 font-medium tracking-wider uppercase font-mono">Medium</span>
                  <span className="text-art-charcoal font-medium font-artistic text-base leading-tight">
                    {artwork.medium}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-art-charcoal/50 font-medium tracking-wider uppercase font-mono">Dimensions</span>
                  <span className="text-art-charcoal font-semibold text-[13px] tracking-wide">
                    {artwork.dimensions}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-art-charcoal/50 font-medium tracking-wider uppercase font-mono">Creation Year</span>
                  <span className="text-art-charcoal font-semibold text-[13px] tracking-wide flex items-center gap-1">
                    <Calendar size={13} className="text-art-dark-gold" />
                    {artwork.year}
                  </span>
                </div>
              </div>

              {/* Soulful Narrative */}
              <div className="space-y-3">
                <h4 className="font-serif text-lg text-art-earth font-semibold flex items-center gap-2">
                  <FileText size={16} className="text-art-accent/70" />
                  Behind the Canvas
                </h4>
                <p className="font-artistic italic text-[17px] md:text-[18px] text-art-charcoal/80 leading-relaxed tracking-wide">
                  "{artwork.story}"
                </p>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="mt-8 pt-6 border-t border-art-gold/15 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <button
                onClick={() => onInquire(artwork.name)}
                className="w-full sm:flex-1 py-3 px-5 sm:px-6 bg-art-charcoal text-art-beige font-serif hover:bg-art-dark-gold hover:text-white transition-all duration-300 flex items-center justify-center gap-2 tracking-wide font-medium border border-art-charcoal relative group overflow-hidden"
                id="modal-inquire-btn"
              >
                <Compass size={16} className="text-art-gold" />
                Inquire For Custom Commission
              </button>
              
              <button
                onClick={onClose}
                className="py-3 px-5 border border-art-charcoal/20 hover:border-art-charcoal text-art-charcoal/70 hover:text-art-charcoal font-sans text-xs uppercase tracking-widest transition-all duration-300 text-center"
                id="modal-close-under-btn"
              >
                Close Gallery Frame
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
