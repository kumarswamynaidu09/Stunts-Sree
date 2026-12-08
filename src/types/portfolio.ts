export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export interface ShowreelMedia {
  title: string;
  poster: ImageAsset;
  videoUrl?: string;
  videoUrls?: string[];
  captionsUrl?: string;
  description: string;
}

export interface Profile {
  displayName: string;
  wordmark: string;
  role: string;
  tagline: string;
  heroTagline: string;
  heroStatement: string;
  heroVideoUrl?: string;
  heroMobileVideoUrl?: string;
  bio: string[];
  specialties: string[];
  verifiedAchievements: string[];
  portrait: ImageAsset;
  heroPoster: ImageAsset;
  showreel?: ShowreelMedia;
  contactName: string;
  email: string;
  location: string;
  contactStatement: string;
  imdbUrl: string;
  socials: SocialLink[];
}

export interface CreditEntry {
  label: string;
  value: string;
}

export interface Work {
  slug: string;
  title: string;
  role: string;
  year: number;
  language?: string;
  summary: string;
  poster: ImageAsset;
  mediaUrl?: string;
  captionsUrl?: string;
  imdbUrl?: string;
  verifiedCredits: CreditEntry[];
  featured: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}
