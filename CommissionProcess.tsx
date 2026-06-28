/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ReactNode } from "react";
import { 
  MessageSquare, 
  Palette, 
  CheckCircle, 
  Paintbrush, 
  Image as ImageIcon, 
  Truck, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import { motion } from "motion/react";

interface ProcessStep {
  number: number;
  title: string;
  icon: ReactNode;
  subtitle: string;
  description: string;
  timelineEstimate: string;
  clientPayload: string;
}

const STEPS_DATA: ProcessStep[] = [
  {
    number: 1,
    title: "Consultation",
    icon: <MessageSquare className="w-6 h-6" />,
    subtitle: "Understanding your sacred space & intent",
    description: "We begin of our journey with an open conversation. You share the style of artwork you desire (e.g., Shrinathji Pichwai, sacred yantra mandala, or Lippan art) and where it will be mounted. We discuss dimensions, room lighting conditions, spiritual intentions, and custom details that will make the artwork highly personal.",
    timelineEstimate: "1 - 2 Days",
    clientPayload: "No obligation consultation call or chat"
  },
  {
    number: 2,
    title: "Concept Discussion",
    icon: <Palette className="w-6 h-6" />,
    subtitle: "Pencil drafting and visual exploration",
    description: "I construct preliminary conceptual charcoal & pencil drafts mapping the layout, central deity postures, or mandala outer divisions. This stage defines the aesthetic skeleton. We review the patterns together, adjusting geometric elements or relief margins until the architectural framework feels complete.",
    timelineEstimate: "3 - 5 Days",
    clientPayload: "Digital high-res charcoal or pencil sketch mock"
  },
  {
    number: 3,
    title: "Advance Confirmation",
    icon: <CheckCircle className="w-6 h-6" />,
    subtitle: "Ethical binding & premium material procurement",
    description: "Upon approval of the concept sketch, we confirm the contract with a 50% advance. This unlocks materials collection: I source genuine Belgian linen canvas, hand-curate high-grade pigments, premium wood frames, water-cured muckgiri clays for Lippan work, and authentic 24k gold leaf directly from traditional gilders.",
    timelineEstimate: "1 - 2 Days",
    clientPayload: "Authorized Invoice, tracking Portal ID, and materials ledger"
  },
  {
    number: 4,
    title: "Artwork Creation",
    icon: <Paintbrush className="w-6 h-6" />,
    subtitle: "Sadhana - Manifestation on the canvas",
    description: "The actual core creation happens. This stage is a long, highly disciplined meditative practice. For Lippan artwork, this involves kneading specific clays, laying relief lines, and embedding individual mirror facets. For devotional Pichwai, it means laying fine brushwork layers, gilding gold sheet accents, and building depth with natural pigments.",
    timelineEstimate: "3 - 6 Weeks (depending on complexity)",
    clientPayload: "Real-time updates visible via the studio tracker"
  },
  {
    number: 5,
    title: "Progress Updates",
    icon: <ImageIcon className="w-6 h-6" />,
    subtitle: "Transparent reviews & final touch-ups",
    description: "You are never in the dark. Once the colors and detailing are locked, I provide professional high-resolution photos and video tours under distinct lighting. You see the artwork's details up close, allowing minor feedback or gold leaf shimmer check. The artwork is then sealed with imported archival matte varnish to ensure timeless preservation.",
    timelineEstimate: "2 - 3 Days",
    clientPayload: "High-resolution digital gallery walkthrough"
  },
  {
    number: 6,
    title: "Final Delivery",
    icon: <Truck className="w-6 h-6" />,
    subtitle: "Crated premium transport and installation",
    description: "The masterpiece is packaged inside a custom foam-insulated wooden crate to safeguard mirrors and clay models against any stress. We arrange reliable, insured courier dispatch or local hand installation. Your tracking page is finalized, and the artwork is mounted in your space to begin its long visual lifecycle.",
    timelineEstimate: "3 - 7 Transit Days",
    clientPayload: "Insured crate courier with personalized mounting guide & varnish wax"
  }
];

export default function CommissionProcess() {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <div className="bg-art-beige px-6 py-12 md:p-12 border border-art-gold/20" id="commission-process-wrapper">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
        {/* Left column: Step Selection Cards */}
        <div className="w-full md:w-[45%] flex flex-col gap-3">
          <div className="mb-4">
            <span className="text-xs uppercase tracking-widest text-art-accent font-semibold font-sans">Traditional System</span>
            <h4 className="font-serif text-2xl lg:text-3xl text-art-charcoal font-medium mt-1">Sadhana of Creation</h4>
            <p className="font-sans text-xs text-art-charcoal/60 mt-1 leading-relaxed">
              Every custom painting is crafted in an organized 6-step spiritual and structural framework. Select a step to view details:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {STEPS_DATA.map((step) => {
              const isActive = activeStep === step.number;
              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(step.number)}
                  className={`w-full text-left p-4 transition-all duration-300 flex items-center gap-4 relative overflow-hidden ring-1 ${
                    isActive
                      ? "bg-art-charcoal ring-art-gold/50 text-[#fff]"
                      : "bg-white/50 ring-art-gold/10 text-art-charcoal/80 hover:bg-white"
                  }`}
                  id={`process-step-btn-${step.number}`}
                >
                  {/* Subtle active indicators */}
                  {isActive && (
                    <motion.div
                      layoutId="active-step-bar"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-art-gold"
                    />
                  )}

                  {/* Step Number Badge */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-serif text-xs font-semibold ${
                    isActive 
                      ? "bg-art-gold text-art-charcoal" 
                      : "bg-art-beige text-art-earth"
                  }`}>
                    {step.number}
                  </div>

                  {/* Step Title & Brief */}
                  <div className="flex-1 min-w-0">
                    <p className={`font-serif text-sm font-semibold tracking-wide ${isActive ? "text-art-gold" : "text-art-charcoal"}`}>
                      {step.title}
                    </p>
                    <p className={`font-sans text-xs truncate ${isActive ? "text-art-beige/60" : "text-art-charcoal/50"}`}>
                      {step.subtitle}
                    </p>
                  </div>

                  {/* Arrow Indicator */}
                  <ArrowRight 
                    size={14} 
                    className={`transform transition-transform ${isActive ? "translate-x-1 text-art-gold rotate-0" : "text-art-charcoal/20 -rotate-45"}`} 
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Dynamic Display Panel block */}
        <div className="w-full md:w-[55%] flex flex-col justify-between bg-white border border-art-gold/15 p-6 md:p-8 relative overflow-hidden">
          {/* Faint background circle graphic */}
          <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-art-beige/40 border border-art-gold/10 pointer-events-none flex items-center justify-center">
            <div className="w-24 h-24 rounded-full border border-art-gold/10" />
          </div>

          <div className="relative space-y-6">
            {/* Header showing active icon & number */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-art-beige text-art-accent ring-1 ring-art-gold/20 flex items-center justify-center">
                {STEPS_DATA[activeStep - 1].icon}
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#a68042] uppercase font-bold block">
                  Phase 0{activeStep} / 06
                </span>
                <h5 className="font-serif text-xl md:text-2xl text-art-charcoal font-medium leading-none mt-1">
                  {STEPS_DATA[activeStep - 1].title}
                </h5>
              </div>
            </div>

            {/* Core Subtitle & Description */}
            <div className="space-y-3">
              <p className="font-serif italic text-base text-art-dark-gold font-medium">
                "{STEPS_DATA[activeStep - 1].subtitle}"
              </p>
              <p className="font-sans text-[13px] md:text-[14px] text-art-charcoal/70 leading-relaxed font-light">
                {STEPS_DATA[activeStep - 1].description}
              </p>
            </div>

            {/* Micro Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-art-gold/15">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-art-charcoal/40 block">Average Duration</span>
                <span className="font-serif text-sm font-semibold tracking-wide text-art-earth block">
                  {STEPS_DATA[activeStep - 1].timelineEstimate}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-art-charcoal/40 block">Deliverables Provided</span>
                <span className="font-sans text-[12px] text-art-charcoal/80 block flex items-center gap-1">
                  <Sparkles size={11} className="text-art-gold shrink-0" />
                  {STEPS_DATA[activeStep - 1].clientPayload}
                </span>
              </div>
            </div>
          </div>

          {/* Prompt banner footer */}
          <div className="mt-8 pt-4 border-t border-art-gold/10 text-[11px] font-sans text-art-charcoal/40 flex items-center gap-2">
            <span>Next step automatically proceeds upon digital client sign-off.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
