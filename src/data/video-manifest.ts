import type { VideoPlacement } from './collection-themes';
import { COLLECTION_THEMES } from './collection-themes';

/**
 * Video Manifest — Typed video placeholder definitions
 *
 * This exports video placements for the VideoPlaceholder component.
 * Videos use the VideoPlacement interface from collection-themes.ts
 */

// Re-export VideoPlacement type for use in components
export type { VideoPlacement };

/**
 * Get all video placements by collection
 */
export function getAllVideoPlacements(): VideoPlacement[] {
  return Object.values(COLLECTION_THEMES).flatMap(theme => theme.videoPlacements);
}

/**
 * Get video placements for collection pages
 */
export function getCollectionVideoPlacements(
  collectionId: 'monolith' | 'lumen' | 'strata'
): VideoPlacement[] {
  return COLLECTION_THEMES[collectionId].videoPlacements;
}

/**
 * Get global (non-collection) video placements
 */
export function getGlobalVideoPlacements(): VideoPlacement[] {
  // Videos without a specific collection go to global pages like home, about, journal
  return [
    {
      id: 'global-hero',
      label: 'SOLUN Global Hero',
      description: 'Brand film: all three collections in sequence — Monolith volcanic, Lumen aquatic, Strata geological. Unified by regenerative ECONYL® thread.',
      location: 'hero',
      collectionId: null,
      aspectRatio: '16:10',
      minDuration: 30,
      maxDuration: 60,
      hasAudio: true,
      posterPath: '/images/campaign/solun/global-hero-poster.webp',
      specs: {
        resolution: '8K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '50 Mbps',
      },
    },
    // Add more global videos as they are created
  ];
}

/**
 * Get video placements by location (e.g., 'hero', 'editorial')
 */
export function getVideosByLocation(
  location: VideoPlacement['location']
): VideoPlacement[] {
  return getAllVideoPlacements().filter(v => v.location === location);
}

/**
 * Video manifest structure for future expansion
 * Maps video IDs to their full metadata
 */
export interface VideoManifestEntry {
  id: string;
  title: string;
  description: string;
  filePath: string;
  placeholderPath: string;
  duration: number;
  hasAudio: boolean;
  collectionId: 'monolith' | 'lumen' | 'strata' | null;
  tags: string[];
  status: 'pending' | 'placeholder' | 'active';
}

/**
 * Video manifest entries
 * Status tracks video production progress
 */
export const VIDEO_MANIFEST: VideoManifestEntry[] = [
  // GLOBAL VIDEOS
  {
    id: 'global-hero',
    title: 'SOLUN Global Hero Film',
    description: 'Brand film featuring all three collections in sequence',
    filePath: '/videos/global-hero.mp4',
    placeholderPath: '/images/campaign/solun/global-hero-poster.webp',
    duration: 30,
    hasAudio: true,
    collectionId: null,
    tags: ['brand', 'collections', 'intro'],
    status: 'placeholder',
  },
  {
    id: 'about-brand-story',
    title: 'The SOLUN Story',
    description: 'Documentary-style: architecture, materials, craftsmanship',
    filePath: '/videos/about-brand-story.mp4',
    placeholderPath: '/images/editorial/about-poster.webp',
    duration: 120,
    hasAudio: true,
    collectionId: null,
    tags: ['documentary', 'process', 'craftsmanship'],
    status: 'placeholder',
  },

  // MONOLITH VIDEOS
  {
    id: 'monolith-hero',
    title: 'MONOLITH Hero Video',
    description: 'Cinematic: model in Obsidian against volcanic basalt',
    filePath: '/videos/collections/monolith-hero.mp4',
    placeholderPath: '/images/campaign/solun/monolith-hero-poster.webp',
    duration: 20,
    hasAudio: false,
    collectionId: 'monolith',
    tags: ['hero', 'volcanic', 'obsidian'],
    status: 'placeholder',
  },
  {
    id: 'monolith-landing',
    title: 'MONOLITH Collection Landing',
    description: 'Hero video for Monolith collection landing page',
    filePath: '/videos/collections/monolith-landing.mp4',
    placeholderPath: '/images/campaign/solun/monolith-collection-landing-poster.webp',
    duration: 30,
    hasAudio: false,
    collectionId: 'monolith',
    tags: ['collection', 'landing'],
    status: 'placeholder',
  },

  // LUMEN VIDEOS
  {
    id: 'lumen-hero',
    title: 'LUMEN Hero Video',
    description: 'Cinematic: model in Pearl at water\'s edge',
    filePath: '/videos/collections/lumen-hero.mp4',
    placeholderPath: '/images/campaign/solun/lumen-hero-poster.webp',
    duration: 20,
    hasAudio: true,
    collectionId: 'lumen',
    tags: ['hero', 'aquatic', 'refractive'],
    status: 'placeholder',
  },
  {
    id: 'lumen-landing',
    title: 'LUMEN Collection Landing',
    description: 'Hero video for Lumen collection landing page',
    filePath: '/videos/collections/lumen-landing.mp4',
    placeholderPath: '/images/campaign/solun/lumen-collection-landing-poster.webp',
    duration: 30,
    hasAudio: true,
    collectionId: 'lumen',
    tags: ['collection', 'landing'],
    status: 'placeholder',
  },

  // STRATA VIDEOS
  {
    id: 'strata-hero',
    title: 'STRATA Hero Video',
    description: 'Cinematic: model in Terracotta against sedimentary pool',
    filePath: '/videos/collections/strata-hero.mp4',
    placeholderPath: '/images/campaign/solun/strata-hero-poster.webp',
    duration: 20,
    hasAudio: false,
    collectionId: 'strata',
    tags: ['hero', 'sedimentary', 'terracotta'],
    status: 'placeholder',
  },
  {
    id: 'strata-landing',
    title: 'STRATA Collection Landing',
    description: 'Hero video for Strata collection landing page',
    filePath: '/videos/collections/strata-landing.mp4',
    placeholderPath: '/images/campaign/solun/strata-collection-landing-poster.webp',
    duration: 30,
    hasAudio: false,
    collectionId: 'strata',
    tags: ['collection', 'landing'],
    status: 'placeholder',
  },

  // PRODUCT VIDEOS
  {
    id: 'monolith-one-hero',
    title: 'Monolith One 360° View',
    description: '360° orbital view showing continuous strap loop architecture',
    filePath: '/videos/products/monolith-one-hero.mp4',
    placeholderPath: '/images/products/monolith-one/obsidian-hero-poster.jpg',
    duration: 8,
    hasAudio: false,
    collectionId: 'monolith',
    tags: ['product', 'gallery', 'architecture'],
    status: 'placeholder',
  },
  {
    id: 'monolith-two-hero',
    title: 'Monolith Two 360° View',
    description: '360° view showing asymmetric drape and migrating strap',
    filePath: '/videos/products/monolith-two-hero.mp4',
    placeholderPath: '/images/products/monolith-two/obsidian-hero-poster.jpg',
    duration: 8,
    hasAudio: false,
    collectionId: 'monolith',
    tags: ['product', 'gallery', 'asymmetric'],
    status: 'placeholder',
  },
  {
    id: 'monolith-three-hero',
    title: 'Monolith Three 360° View',
    description: '360° view showing high-waist folded architecture',
    filePath: '/videos/products/monolith-three-hero.mp4',
    placeholderPath: '/images/products/monolith-three/obsidian-hero-poster.jpg',
    duration: 8,
    hasAudio: false,
    collectionId: 'monolith',
    tags: ['product', 'gallery', 'high-waist'],
    status: 'placeholder',
  },

  {
    id: 'lumen-one-hero',
    title: 'Lumen One 360° View',
    description: '360° view showing refractive double-layer mesh',
    filePath: '/videos/products/lumen-one-hero.mp4',
    placeholderPath: '/images/products/lumen-one/pearl-hero-poster.jpg',
    duration: 8,
    hasAudio: false,
    collectionId: 'lumen',
    tags: ['product', 'gallery', 'refractive'],
    status: 'placeholder',
  },
  {
    id: 'lumen-two-hero',
    title: 'Lumen Two 360° View',
    description: '360° view showing continuous halter-to-bodice construction',
    filePath: '/videos/products/lumen-two-hero.mp4',
    placeholderPath: '/images/products/lumen-two/pearl-hero-poster.jpg',
    duration: 8,
    hasAudio: false,
    collectionId: 'lumen',
    tags: ['product', 'gallery', 'halter'],
    status: 'placeholder',
  },
  {
    id: 'lumen-three-hero',
    title: 'Lumen Three 360° View',
    description: '360° view showing high-leg refractive architecture',
    filePath: '/videos/products/lumen-three-hero.mp4',
    placeholderPath: '/images/products/lumen-three/pearl-hero-poster.jpg',
    duration: 8,
    hasAudio: false,
    collectionId: 'lumen',
    tags: ['product', 'gallery', 'high-leg'],
    status: 'placeholder',
  },

  {
    id: 'strata-one-hero',
    title: 'Strata One 360° View',
    description: '360° view showing three-layer tonal ribbed construction',
    filePath: '/videos/products/strata-one-hero.mp4',
    placeholderPath: '/images/products/strata-one/terracotta-hero-poster.jpg',
    duration: 8,
    hasAudio: false,
    collectionId: 'strata',
    tags: ['product', 'gallery', 'ribbed'],
    status: 'placeholder',
  },
  {
    id: 'strata-two-hero',
    title: 'Strata Two 360° View',
    description: '360° view showing internal boning channels and brass clasp',
    filePath: '/videos/products/strata-two-hero.mp4',
    placeholderPath: '/images/products/strata-two/terracotta-hero-poster.jpg',
    duration: 8,
    hasAudio: false,
    collectionId: 'strata',
    tags: ['product', 'gallery', 'boning'],
    status: 'placeholder',
  },
  {
    id: 'strata-three-hero',
    title: 'Strata Three 360° View',
    description: '360° view showing folded waistband and shadow details',
    filePath: '/videos/products/strata-three-hero.mp4',
    placeholderPath: '/images/products/strata-three/terracotta-hero-poster.jpg',
    duration: 8,
    hasAudio: false,
    collectionId: 'strata',
    tags: ['product', 'gallery', 'waistband'],
    status: 'placeholder',
  },
];

/**
 * Get video manifest entry by ID
 */
export function getVideoById(id: string): VideoManifestEntry | undefined {
  return VIDEO_MANIFEST.find(v => v.id === id);
}

/**
 * Get video manifest entries by collection
 */
export function getVideosByCollection(collectionId: 'monolith' | 'lumen' | 'strata'): VideoManifestEntry[] {
  return VIDEO_MANIFEST.filter(v => v.collectionId === collectionId);
}

/**
 * Get video manifest entries by status
 */
export function getVideosByStatus(status: 'pending' | 'placeholder' | 'active'): VideoManifestEntry[] {
  return VIDEO_MANIFEST.filter(v => v.status === status);
}

/**
 * Get placeholder video paths (for development/testing)
 */
export function getPlaceholderVideoPaths(): string[] {
  return VIDEO_MANIFEST.filter(v => v.status === 'placeholder').map(v => v.placeholderPath);
}

/**
 * Video production progress tracker
 */
export interface VideoProgress {
  total: number;
  placeholder: number;
  active: number;
  pending: number;
  byCollection: {
    monolith: { placeholder: number; active: number; pending: number };
    lumen: { placeholder: number; active: number; pending: number };
    strata: { placeholder: number; active: number; pending: number };
    global: { placeholder: number; active: number; pending: number };
  };
}

/**
 * Calculate video production progress
 */
export function getVideoProgress(): VideoProgress {
  const total = VIDEO_MANIFEST.length;
  const placeholder = VIDEO_MANIFEST.filter(v => v.status === 'placeholder').length;
  const active = VIDEO_MANIFEST.filter(v => v.status === 'active').length;
  const pending = VIDEO_MANIFEST.filter(v => v.status === 'pending').length;

  const byCollection = {
    monolith: {
      placeholder: getVideosByCollection('monolith').filter(v => v.status === 'placeholder').length,
      active: getVideosByCollection('monolith').filter(v => v.status === 'active').length,
      pending: getVideosByCollection('monolith').filter(v => v.status === 'pending').length,
    },
    lumen: {
      placeholder: getVideosByCollection('lumen').filter(v => v.status === 'placeholder').length,
      active: getVideosByCollection('lumen').filter(v => v.status === 'active').length,
      pending: getVideosByCollection('lumen').filter(v => v.status === 'pending').length,
    },
    strata: {
      placeholder: getVideosByCollection('strata').filter(v => v.status === 'placeholder').length,
      active: getVideosByCollection('strata').filter(v => v.status === 'active').length,
      pending: getVideosByCollection('strata').filter(v => v.status === 'pending').length,
    },
    global: {
      placeholder: VIDEO_MANIFEST.filter(v => v.collectionId === null && v.status === 'placeholder').length,
      active: VIDEO_MANIFEST.filter(v => v.collectionId === null && v.status === 'active').length,
      pending: VIDEO_MANIFEST.filter(v => v.collectionId === null && v.status === 'pending').length,
    },
  };

  return { total, placeholder, active, pending, byCollection };
}