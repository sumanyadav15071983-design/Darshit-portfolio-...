/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { Mail, Phone, MapPin, Compass, CheckCircle2, Award, ArrowUpRight, MessageSquare, ShieldAlert } from "lucide-react";

interface ContactProps {
  onInquirySubmitted?: () => void;
  initialArtworkName?: string;
}

export default function Contact({ onInquirySubmitted, initialArtworkName = "" }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [artStyle, setArtStyle] = useState(initialArtworkName || "Devotional Painting");
  const [dimensions, setDimensions] = useState("24 x 24 inches");
  const [message, setMessage] = useState("");

  const [isSuccess, setIsSuccess] = useState(false);
  const [whatsappHref, setWhatsappHref] = useState("");

  // Sync state if initialArtworkName prop changes dynamically from other parts of the site
  useEffect(() => {
    if (initialArtworkName) {
      // If the incoming name is one of our categories, match it directly inside the dropdown
      const validCategories = ["Face Portrait", "Mandala Art", "Devotional Painting", "Custom Painting", "Lippan Clay-Mirror Art"];
      if (validCategories.includes(initialArtworkName)) {
        setArtStyle(initialArtworkName);
      } else {
        setArtStyle("Custom Painting");
      }
      
      setMessage(`Hello Darshit, I am deeply inspired by your "${initialArtworkName}" masterpiece and would love to commission a bespoke custom creation in a similar spirit.`);
    }
  }, [initialArtworkName]);

  const handleStyleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setArtStyle(e.target.value);
  };

  const handleDimensionChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setDimensions(e.target.value);
  };

  const handleSubmitInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Please provide your name and contact phone number. Darshit needs these details to reach you on WhatsApp.");
      return;
    }

    // Build the exact WhatsApp message template requested:
    const textPart = `Hello Vedic Canvas Studio,

Name: ${name}
Phone: ${phone}${email ? `\nEmail: ${email}` : ""}

Artwork Type: ${artStyle}
Size: ${dimensions}

Requirements:
${message || "No specific additional requirements requested."}

I would like to commission an artwork.`;

    const encodedText = encodeURIComponent(textPart);
    const whatsappUrl = `https://wa.me/919621100991?text=${encodedText}`;

    setWhatsappHref(whatsappUrl);
    setIsSuccess(true);

    if (onInquirySubmitted) {
      onInquirySubmitted();
    }

    // Attempt Click-to-Chat trigger
    window.open(whatsappUrl, "_blank");
  };

  const handleResetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setIsSuccess(false);
    setWhatsappHref("");
  };

  return (
    <section 
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white border-t border-art-gold/15" 
      id="contact-section"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-art-gold font-sans font-black">Besboke Request</span>
          <h3 className="font-serif text-3xl md:text-4xl text-art-charcoal font-medium tracking-tight">
            Commission an Artwork
          </h3>
          <p className="font-sans text-[13px] text-art-charcoal/60 leading-relaxed max-w-md mx-auto">
            Ready to integrate a traditional, luxury devotional masterpiece or custom portrait into your home sanctuary? Submit your brief for direct consultation with Darshit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch pt-4">
          
          {/* Left Column: Coordinates & Studio card */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              {/* Profile Card */}
              <div className="p-6 bg-art-beige/25 border border-art-gold/15 shadow-xs relative">
                <span className="absolute top-4 right-4 text-art-gold">
                  <Award size={24} />
                </span>
                
                <h4 className="font-serif text-sm font-bold tracking-widest text-art-charcoal uppercase leading-none">DARSHIT YADAV</h4>
                <p className="font-serif italic text-xs text-art-dark-gold mt-1.5">Artist &bull; Creator &bull; Founder</p>
                
                <div className="w-12 h-px bg-art-gold/40 my-4" />
                
                <p className="font-sans text-[12px] text-art-charcoal/70 leading-relaxed font-light">
                  Founder of Vedic Canvas Studio. Specializing in high-precision charcoal portraits, sacred geometry mandalas, intricate traditional Pichwai iconography, and customized glass-mirror Lippan art installations.
                </p>
              </div>

              {/* Coordinates List */}
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-white border border-art-gold/10">
                  <div className="p-3 bg-art-gold-light text-art-dark-gold shrink-0">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-wider text-art-charcoal/40 block">Immediate WhatsApp</span>
                    <a href="https://wa.me/919621100991" target="_blank" rel="noopener noreferrer" className="font-mono text-sm font-semibold tracking-wider text-art-charcoal hover:text-art-dark-gold transition-colors">
                      +91 9621100991
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-white border border-art-gold/10">
                  <div className="p-3 bg-art-gold-light text-art-dark-gold shrink-0">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-wider text-art-charcoal/40 block">Studio Email</span>
                    <a href="mailto:sumanyadav15071983@gmail.com" className="font-sans text-sm font-semibold text-art-charcoal hover:text-art-dark-gold transition-colors select-all">
                      sumanyadav15071983@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-white border border-art-gold/10">
                  <div className="p-3 bg-art-gold-light text-art-dark-gold shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-wider text-art-charcoal/40 block">Origin Location</span>
                    <span className="font-serif text-xs font-semibold text-art-charcoal">
                      Vedic Canvas Studio, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Note block */}
            <div className="p-5 border-l-2 border-art-gold bg-art-beige/20 text-xs text-art-charcoal/60 space-y-2 font-sans">
              <p className="font-semibold text-art-charcoal">Pre-Commission Note:</p>
              <p className="font-light leading-relaxed">
                As Darshit practices strict manual processes with pure resins, gold leaf gildings, and bespoke alignments, lead creation cycles range from 3 to 6 weeks. Authentic certificates of creation are signed and dispatched inside secure wooden packages.
              </p>
            </div>

          </div>

          {/* Right Column: Premium Interactive Commission Form */}
          <div className="lg:col-span-7 bg-art-beige/10 border border-art-gold/20 p-6 md:p-8 relative">
            
            {isSuccess ? (
              /* Success Stage */
              <div className="h-full flex flex-col justify-center items-center text-center py-10 space-y-6 animate-fadeIn" id="contact-success-panel">
                <div className="p-4 bg-art-gold-light text-art-dark-gold border border-art-gold/20 rounded-full animate-bounce">
                  <CheckCircle2 size={32} />
                </div>
                
                <div className="space-y-2 max-w-sm">
                  <h4 className="font-serif text-2xl font-semibold text-art-charcoal">Direct-to-WhatsApp Form Ready</h4>
                  <p className="font-sans text-xs text-art-charcoal/60 leading-relaxed font-light">
                    Your luxury brief is generated! We have initiated WhatsApp Click-to-Chat to securely launch your request.
                  </p>
                </div>

                {/* Simulated logged request receipt */}
                <div className="bg-white p-4 border border-art-gold/15 text-left w-full text-xs font-sans space-y-3.5 max-w-md shadow-xs">
                  <p className="border-b border-art-gold/10 pb-1.5 font-bold font-serif text-art-dark-gold">Inquiry Overview</p>
                  <div className="space-y-1.5 font-mono text-[11px] text-art-charcoal/80">
                    <div><span className="text-art-charcoal/40">NAME:</span> {name}</div>
                    <div><span className="text-art-charcoal/40">PHONE:</span> {phone}</div>
                    <div><span className="text-art-charcoal/40">ARTWORK:</span> {artStyle}</div>
                    <div><span className="text-art-charcoal/40">SIZE:</span> {dimensions}</div>
                  </div>
                  <div className="bg-[#25D366]/5 p-2 rounded border border-[#25D366]/20 flex items-start gap-2 text-[11px]">
                    <ShieldAlert size={14} className="text-[#25D366] shrink-0 mt-0.5" />
                    <p className="text-[#25D366]/80 leading-relaxed">
                      If the chat did not launch automatically, please hit the elegant <strong>Send to WhatsApp</strong> button below to finalize your quote instantly.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-sans text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md shadow-[#25D366]/10"
                    id="whatsapp-direct-btn"
                  >
                    <MessageSquare size={14} />
                    Send to WhatsApp
                    <ArrowUpRight size={14} />
                  </a>
                  <button
                    onClick={handleResetForm}
                    className="px-6 py-3 border border-art-charcoal/20 hover:border-art-charcoal bg-transparent text-art-charcoal font-serif text-xs uppercase tracking-widest transition-all cursor-pointer"
                    id="reset-form-btn"
                  >
                    Restart Brief
                  </button>
                </div>
              </div>
            ) : (
              /* Core Form Column */
              <form onSubmit={handleSubmitInquiry} className="space-y-5" id="commission-inquiry-form">
                <div className="border-b border-art-gold/15 pb-3">
                  <h4 className="font-serif text-lg font-medium text-art-charcoal">Redefining Spiritual Space</h4>
                  <p className="font-sans text-[11px] text-art-charcoal/40 mt-1">Specify your spatial parameters and select your category to begin the custom creation sadhana.</p>
                </div>

                {/* Form Inputs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  
                  {/* Collector Name */}
                  <div className="space-y-1">
                    <label htmlFor="inquiry-name" className="text-art-charcoal/60 font-semibold uppercase tracking-wider block">Your Full Name *</label>
                    <input
                      type="text"
                      id="inquiry-name"
                      required
                      placeholder="e.g. Ajit Singh Yadav"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-3 bg-white border border-art-gold/20 outline-none focus:border-art-charcoal focus:ring-0 transition-all text-xs text-art-charcoal font-medium"
                    />
                  </div>

                  {/* Contact Number */}
                  <div className="space-y-1">
                    <label htmlFor="inquiry-phone" className="text-art-charcoal/60 font-semibold uppercase tracking-wider block">Phone Number *</label>
                    <input
                      type="tel"
                      id="inquiry-phone"
                      required
                      placeholder="e.g. 9621100991"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-3 bg-white border border-art-gold/20 outline-none focus:border-art-charcoal focus:ring-0 transition-all text-xs text-art-charcoal font-medium"
                    />
                  </div>

                  {/* Email address (optional) */}
                  <div className="space-y-1 sm:col-span-2">
                    <label htmlFor="inquiry-email" className="text-art-charcoal/60 font-semibold uppercase tracking-wider block">Email Address (Optional)</label>
                    <input
                      type="email"
                      id="inquiry-email"
                      placeholder="e.g. client@sanctuary.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 bg-white border border-art-gold/20 outline-none focus:border-art-charcoal focus:ring-0 transition-all text-xs text-art-charcoal font-medium"
                    />
                  </div>

                  {/* Artwork Style dropdown */}
                  <div className="space-y-1">
                    <label htmlFor="inquiry-style" className="text-art-charcoal/60 font-semibold uppercase tracking-wider block">Artwork Type</label>
                    <select
                      id="inquiry-style"
                      value={artStyle}
                      onChange={handleStyleChange}
                      className="w-full p-3 bg-white border border-art-gold/20 outline-none focus:border-art-charcoal focus:ring-0 transition-all text-xs text-art-charcoal font-medium cursor-pointer"
                    >
                      <option value="Face Portrait">Face Portrait</option>
                      <option value="Mandala Art">Mandala Art</option>
                      <option value="Devotional Painting">Devotional Painting</option>
                      <option value="Custom Painting">Custom Painting</option>
                      <option value="Lippan Clay-Mirror Art">Lippan Clay-Mirror Art</option>
                    </select>
                  </div>

                  {/* Proportions / Dimensions dropdown */}
                  <div className="space-y-1">
                    <label htmlFor="inquiry-dimensions" className="text-art-charcoal/60 font-semibold uppercase tracking-wider block">Size Requirement</label>
                    <select
                      id="inquiry-dimensions"
                      value={dimensions}
                      onChange={handleDimensionChange}
                      className="w-full p-3 bg-white border border-art-gold/20 outline-none focus:border-art-charcoal focus:ring-0 transition-all text-xs text-art-charcoal font-medium cursor-pointer"
                    >
                      <option value="12 x 12 inches">12 x 12 inches (Small Accent)</option>
                      <option value="18 x 18 inches">18 x 18 inches (Perfect Altar)</option>
                      <option value="24 x 24 inches">24 x 24 inches (Traditional Square)</option>
                      <option value="24 x 36 inches">24 x 36 inches (Portrait Canvas)</option>
                      <option value="36 x 48 inches">36 x 48 inches (Grand Pichwai / Statement)</option>
                      <option value="Custom Proportions">Custom Sizing (Specify below)</option>
                    </select>
                  </div>

                  {/* Personal Narrative / Message -> Description / Requirements */}
                  <div className="space-y-1 sm:col-span-2">
                    <label htmlFor="inquiry-message" className="text-art-charcoal/60 font-semibold uppercase tracking-wider block">Description / Requirements</label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      placeholder="Specify background color themes, temple conditions, preferred deities, or emotional details to enable customized graphite sketching or resin alignments..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 bg-white border border-art-gold/20 outline-none focus:border-art-charcoal focus:ring-0 transition-all text-xs text-art-charcoal font-medium leading-relaxed resize-none"
                    />
                  </div>

                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 px-5 bg-art-charcoal hover:bg-art-dark-gold text-white font-sans text-xs uppercase tracking-widest transition-all font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:scale-[1.01] active:scale-[0.99] duration-300"
                  id="submit-inquiry-btn"
                >
                  <Compass size={14} className="text-art-gold" />
                  Connect Personally via WhatsApp
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
