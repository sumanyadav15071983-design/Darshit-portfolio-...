/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Artwork {
  id: string;
  name: string;
  clientName?: string;
  category: "Shrinathji Collection" | "Devotional Art" | "Mandala Art" | "Portrait Art" | "Commission Artwork" | "Personal Projects" | "Custom Painting" | "Face Portrait" | "Devotional Painting";
  medium: string;
  dimensions: string;
  year: string;
  story: string;
  imageUrl: string;
}

export interface Highlight {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  text: string;
  artworkName: string;
}

export interface OrderProgressStep {
  name: string;
  label: string;
  status: "completed" | "current" | "scheduled";
  date?: string;
  note?: string;
}

export interface TrackedOrder {
  orderId: string;
  clientName: string;
  artworkType: string;
  dateOrdered: string;
  estimatedDelivery?: string;
  deliveredDate?: string;
  currentStatus: string;
  invoiceNumber: string;
  invoiceAmount: string;
  timeline: OrderProgressStep[];
}
