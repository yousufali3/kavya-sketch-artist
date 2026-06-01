/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Artwork {
  id: string;
  title: string;
  medium: string;
  dimensions: string;
  category: 'portraits' | 'landscapes' | 'wildlife' | 'architecture';
  image: string;
  likes: number;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  rating: number;
  text: string;
  author: string;
  relation: string;
}

export interface CommissionTier {
  id: string;
  name: string;
  priceSymbol: string;
  price: number;
  features: string[];
  isPopular?: boolean;
}
