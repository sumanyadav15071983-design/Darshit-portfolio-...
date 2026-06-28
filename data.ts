/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Artwork, Highlight, Testimonial, TrackedOrder } from "./types";

export const ARTWORKS_DATA: Artwork[] = [
  {
    id: "art-portrait-ajit",
    name: "Face Portrait",
    clientName: "Ajit Singh Yadav",
    category: "Face Portrait",
    medium: "Fine Charcoal, Soft Graphite & Pastel Highlights on Acid-Free Ivory Paper",
    dimensions: "18 x 24 inches",
    year: "2025",
    story: "A bespoke realism commission depicting high-detail skin tones, graceful shadowing, and a luminous depth that brings human warmth and character to life.",
    imageUrl: "/src/assets/images/face_portrait_yadav_1780891977747.png"
  },
  {
    id: "art-mandala-ajit",
    name: "Mandala Art",
    clientName: "Ajit Singh Yadav",
    category: "Mandala Art",
    medium: "Liquid Gold Ink & Highly Pigmented Acrylics on Premium Board",
    dimensions: "24 x 24 inches",
    year: "2024",
    story: "An absolute study of sacred geometry. Featuring nine interlocking triangles that radiate from the dynamic central bindu, completed with 24k gold linings.",
    imageUrl: "/src/assets/images/yantra_mandala_1780887638545.png"
  },
  {
    id: "art-devotional-abhilash",
    name: "Devotional Painting",
    clientName: "Abhilash Yadav",
    category: "Devotional Painting",
    medium: "Acrylic Brushwork, Custom Emboss Relief & 24K Gold Leaf on Canvas",
    dimensions: "36 x 48 inches",
    year: "2025",
    story: "A sacred canvas painting capturing Lord Shrinathji in His iconic posture, using hand-prepared clay relief and gold leaf to radiate timeless spiritual energy.",
    imageUrl: "/src/assets/images/shrinathji_art_1780887623965.png"
  },
  {
    id: "art-custom-zeeshan",
    name: "Custom Painting",
    clientName: "Mohammed Zeeshan",
    category: "Custom Painting",
    medium: "Mixed Media, Coffee-infused Acrylics & 24k Gold Flakes on Premium Canvas",
    dimensions: "30 x 40 inches",
    year: "2025",
    story: "A rich, contemporary abstract layout tailored with deep espresso organic tones, layered with warm cream textures and highlighted with gold foil accents.",
    imageUrl: "/src/assets/images/custom_abstract_gold_1780891993069.png"
  },
  {
    id: "art-custom-anuj",
    name: "Custom Painting",
    clientName: "Anuj Gupta",
    category: "Custom Painting",
    medium: "Authentic Kutch Clay-relief, Inlaid Glass Mirror Shards & Earthy Pigments",
    dimensions: "18 x 18 inches",
    year: "2025",
    story: "A highly stylized, masterfully crafted Lippan relief piece. Radial mirror divisions catch candle glow, bringing traditional architectural folk art to a modern interior space.",
    imageUrl: "/src/assets/images/peacock_lippan_1780887652688.png"
  }
];

export const HIGHLIGHTS: Highlight[] = [
  {
    id: "hl-1",
    title: "5+ Years of Mandala Practice",
    description: "Dedicated to the rigorous mastery of sacred geometry, fine lining, dotting, and radial symmetry in ink and media."
  },
  {
    id: "hl-2",
    title: "Three-Face Portrait Art",
    description: "Experienced in constructing high-complexity multidimensional graphite art capturing deep emotional and devotion states."
  },
  {
    id: "hl-3",
    title: "District Fair Art Stall",
    description: "Successfully represented personal creations at the District Annual Fair, engaging directly with art collectors."
  },
  {
    id: "hl-4",
    title: "Devotional Artwork Portfolio",
    description: "Executed several large-scale paintings inspired by traditional Vedic literature, folklore, and Nathdwara Pichwai themes."
  },
  {
    id: "hl-5",
    title: "Large-Scale Canvases",
    description: "Skilled in mounting large canvases, balancing textures, managing heavy clay embossments, and placing gold leaf layers."
  },
  {
    id: "hl-6",
    title: "Client Commission Projects",
    description: "Conceptualized and executed over 40+ personalized commission orders, working alongside clients from idea to delivery."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Abhishek Sharma",
    role: "Collector & Devotional Enthusiast",
    location: "Vrindavan, UP",
    text: "The Shrinathji canvas painting crafted by Darshit is not just art—it has become the heartbeat of our family prayer room. The texture of the clay relief, the pristine placement of the gold leaf, and his devotion shine through in every light variation. Unprecedented mastery.",
    artworkName: "Nathdwara Swaroop of Shrinathji"
  },
  {
    id: "test-2",
    name: "Meera Deshmukh",
    role: "Interior designer",
    location: "Mumbai, Maharashtra",
    text: "I commissioned Darshit for a large-scale Lippan art wall installation for a modern earthy apartment. His consultation, progress reports via his portal, and attention to mirror-work symmetry were unmatched. He truly has Vedic hands and a modern mind.",
    artworkName: "Mayura Kutch Lippan Ornament"
  },
  {
    id: "test-3",
    name: "Dr. Sandeep Yadav",
    role: "Heritage Art Lover",
    location: "Delhi, NCR",
    text: "The Sri Yantra Mandala is an exquisite mathematical and spiritual wonder. The geometric accuracy combined with the subtle rustic tones of turquoise and vermilion is meditative. Darshit brings a rare patience to his canvas that is rarely seen in our fast-paced age.",
    artworkName: "Sri Yantra Sacred Geometry Mandala"
  }
];

export const PRELOADED_ORDERS: TrackedOrder[] = [
  {
    orderId: "VCS-9621",
    clientName: "Ayush Saxena",
    artworkType: "Large Format Shrinathji Pichwai Canvas",
    dateOrdered: "May 10, 2026",
    estimatedDelivery: "July 02, 2026",
    currentStatus: "Creation Phase (Base painting & detailing)",
    invoiceNumber: "INV-2026-042",
    invoiceAmount: "₹24,500 INR",
    timeline: [
      {
        name: "consultation",
        label: "Consultation & Briefing",
        status: "completed",
        date: "May 11, 2026",
        note: "Initial phone and video session. Understood preferences for emerald green margins & warm oil base."
      },
      {
        name: "concept",
        label: "Concept Sketching & Feedback",
        status: "completed",
        date: "May 14, 2026",
        note: "Charcoal sketch on mini board approved. Standard proportions and gopis positioning agreed."
      },
      {
        name: "advance",
        label: "Advance Confirmation",
        status: "completed",
        date: "May 15, 2026",
        note: "Advance received. Canvas stretched, primed, structure layer initialized."
      },
      {
        name: "creation",
        label: "Artwork Creation & Refinements",
        status: "current",
        date: "In Progress (Since May 19)",
        note: "Laying base paints. Clay relief work completed for the crown and jewelry. Fine detailing has commenced."
      },
      {
        name: "updates",
        label: "Progress Gallery Review",
        status: "scheduled",
        note: "Digital high-res photos and video walkthrough will be shared upon detail completion."
      },
      {
        name: "delivery",
        label: "Final Varnish & Safe Delivery",
        status: "scheduled",
        note: "Includes premium wooden crate shipping, full transit insurance, and touchup kit."
      }
    ]
  },
  {
    orderId: "VCS-1507",
    clientName: "Priyah Patel",
    artworkType: "Infinite Wisdom Peacock Lippan Art",
    dateOrdered: "April 28, 2026",
    estimatedDelivery: "June 12, 2026",
    currentStatus: "Shipped & Transit via Express",
    invoiceNumber: "INV-2026-039",
    invoiceAmount: "₹12,800 INR",
    timeline: [
      {
        name: "consultation",
        label: "Consultation & Briefing",
        status: "completed",
        date: "April 29, 2026",
        note: "Decided on 18-inch wooden panel, deep indigo blue base with traditional circular motif."
      },
      {
        name: "concept",
        label: "Concept Sketching & Feedback",
        status: "completed",
        date: "May 02, 2026",
        note: "Radial division sketch approved. Decided on teardrop shaped central mirrors."
      },
      {
        name: "advance",
        label: "Advance Confirmation",
        status: "completed",
        date: "May 04, 2026",
        note: "Staining of board and custom mud-art mixture cured for clay work."
      },
      {
        name: "creation",
        label: "Artwork Creation & Refinements",
        status: "completed",
        date: "May 24, 2026",
        note: "All clay relief completed. Mirror inlays dried and cleaned. Board sealed for waterproof protection."
      },
      {
        name: "updates",
        label: "Progress Gallery Review",
        status: "completed",
        date: "May 26, 2026",
        note: "Shared final high-res images and video. Received enthusiastic approval!"
      },
      {
        name: "delivery",
        label: "Final Varnish & Safe Delivery",
        status: "current",
        date: "Shipped June 05, 2026",
        note: "Safely padded and crate packed. Dispatched via Premium Art Delivery (Tracking: VCS-TRK-90218)."
      }
    ]
  },
  {
    orderId: "VCS-1983",
    clientName: "Devendra Verma",
    artworkType: "Vedic Yantra Gold Mandala Framed",
    dateOrdered: "March 15, 2026",
    deliveredDate: "April 30, 2026",
    currentStatus: "Delivered & Proudly Mounted",
    invoiceNumber: "INV-2026-030",
    invoiceAmount: "₹18,000 INR",
    timeline: [
      {
        name: "consultation",
        label: "Consultation & Briefing",
        status: "completed",
        date: "March 16, 2026",
        note: "Sri Chakra geometric study as a gift for family temple space."
      },
      {
        name: "concept",
        label: "Concept Sketching & Feedback",
        status: "completed",
        date: "March 19, 2026",
        note: "Mathematical alignment confirmed with classical texts."
      },
      {
        name: "advance",
        label: "Advance Confirmation",
        status: "completed",
        date: "March 20, 2026",
        note: "Curation of organic pigments."
      },
      {
        name: "creation",
        label: "Artwork Creation & Refinements",
        status: "completed",
        date: "April 20, 2026",
        note: "Intricate micro ink-pen linework completed. Gilded borders set."
      },
      {
        name: "updates",
        label: "Progress Gallery Review",
        status: "completed",
        date: "April 22, 2026",
        note: "Interactive zoom-in session to appreciate the micro-linings. Approved."
      },
      {
        name: "delivery",
        label: "Final Varnish & Safe Delivery",
        status: "completed",
        date: "Delivered April 30, 2026",
        note: "Hand-delivered locally in robust glass frame. Installed carefully."
      }
    ]
  }
];
