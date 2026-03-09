// Creator and platform types for Lumelink

export type CreatorCategory = 
  | 'photographer' 
  | 'influencer' 
  | 'videographer' 
  | 'model' 
  | 'content-creator' 
  | 'makeup-artist' 
  | 'stylist';

export type ProfileType = 'creator' | 'client' | 'admin';

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export type PriceType = 'fixed' | 'hourly' | 'package' | 'negotiable';

export interface Creator {
  id: string;
  name: string;
  bio?: string;
  avatarUrl: string;
  coverUrl?: string;
  city: string;
  state?: string;
  country: string;
  category: CreatorCategory;
  specializations: string[];
  languages: string[];
  experienceYears: number;
  rating: number;
  reviewCount: number;
  responseRate: number;
  avgResponseTime: string;
  rankScore: number;
  cityRank: number;
  isVerified: boolean;
  isOnline?: boolean;
  priceRange: {
    min: number;
    max: number;
    currency: string;
  };
  socialLinks?: {
    instagram?: string;
    youtube?: string;
    twitter?: string;
    website?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  priceType: PriceType;
  price: number;
  duration?: string;
  isActive: boolean;
}

export interface PortfolioItem {
  id: string;
  creatorId: string;
  type: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  title?: string;
  description?: string;
  category?: string;
  tags: string[];
  order: number;
  isFeatured: boolean;
}

export interface Review {
  id: string;
  bookingId: string;
  creatorId: string;
  clientId: string;
  clientName: string;
  clientAvatar?: string;
  rating: number;
  reviewText: string;
  photos?: string[];
  isVerified: boolean;
  createdAt: string;
}

export interface Booking {
  id: string;
  creatorId: string;
  clientId: string;
  serviceId: string;
  status: BookingStatus;
  bookingDate: string;
  bookingTime: string;
  requirements?: string;
  notes?: string;
  totalPrice: number;
  createdAt: string;
}

// Mock data helpers
export const CATEGORY_LABELS: Record<CreatorCategory, string> = {
  'photographer': 'Photographer',
  'influencer': 'Influencer',
  'videographer': 'Videographer',
  'model': 'Model',
  'content-creator': 'Content Creator',
  'makeup-artist': 'Makeup Artist',
  'stylist': 'Stylist',
};

export const CATEGORY_ICONS: Record<CreatorCategory, string> = {
  'photographer': '📸',
  'influencer': '✨',
  'videographer': '🎬',
  'model': '💃',
  'content-creator': '🎨',
  'makeup-artist': '💄',
  'stylist': '👗',
};
