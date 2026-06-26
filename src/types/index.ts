import type { ImageMetadata } from 'astro';

export interface ChapterMeta {
  id: string;
  number: string;
  label: string;
  navLabel: string;
  titleLines: [string, string];
  accent: string;
  screenLabel: string;
}

export interface ApproachCard {
  title: string;
  description: string;
  accent: string;
}

export interface TechBadge {
  label: string;
}

export interface Project {
  id: string;
  badgeTop: string;
  badgeSecondary?: string;
  title: string;
  description: string;
  tech: string[];
  ctaLabel?: string;
  ctaHref?: string;
  ctaNote?: string;
  githubHref?: string;
  imageSlotId: string;
  image: ImageMetadata;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imageShape: 'rounded' | 'rect';
  imageRadius?: number;
  /** target box size, in the image's own aspect ratio, so it never gets cropped */
  imageWidth: number;
  imageHeight: number;
  featured: boolean;
}

export interface SkillGroup {
  label: string;
  accent: string;
  items: string[];
}

export interface Experience {
  badge: string;
  period: string;
  title: string;
  org?: string;
  bullets?: string[];
  description?: string;
}

export interface Formation {
  badge: string;
  period: string;
  title: string;
  org?: string;
  description?: string;
}

export interface StreamCard {
  label: string;
  title: string;
  description: string;
  accent: string;
}

export interface ChatMessage {
  author: string;
  color: string;
  message: string;
}

export interface BlueprintField {
  label: string;
  value: string;
}

export interface SocialLink {
  label: string;
  href: string;
  variant: 'default' | 'blue' | 'pink' | 'primary';
  featured?: boolean;
}
