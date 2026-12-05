import type { CampaignImage } from '../types/index.ts';

/**
 * Collection Atmosphere Specifications
 *
 * Defines the complete visual and atmospheric identity for each SOLUN collection.
 * These themes drive the collection-aware theming system via CSS variables and
 * inform component behavior, image treatment, and motion choreography.
 */

export interface CollectionTheme {
  /** Collection identifier (matches route segment) */
  id: 'monolith' | 'lumen' | 'strata';
  /** Display name for UI */
  name: string;
  /** Atmospheric descriptor for copy and metadata */
  atmosphere: string;
  /** Keywords that capture the collection essence */
  keywords: string[];
  /** Color palette tokens — maps to CSS variables in tokens.css */
  colors: {
    /** Primary background */
    bg: string;
    /** Card/panel background */
    surface: string;
    /** Elevated surface (modals, dropdowns) */
    surfaceElevated: string;
    /** Subtle borders and dividers */
    border: string;
    /** Primary text */
    textPrimary: string;
    /** Secondary text */
    textSecondary: string;
    /** Muted/disabled text */
    textMuted: string;
    /** Accent color — primary action, links, focus */
    accent: string;
    /** Accent hover state */
    accentHover: string;
    /** Subtle accent background (buttons, badges) */
    accentSubtle: string;
    /** Glow/shadow tint for accent */
    glow: string;
    /** Shadow color */
    shadow: string;
    /** Overlay/backdrop tint */
    overlay: string;
    /** Focus ring color */
    focus: string;
  };
  /** Typography overrides for this collection */
  typography: {
    /** Display font family override (defaults to Playfair Display) */
    displayFont?: string;
    /** Sans font family override (defaults to DM Sans) */
    sansFont?: string;
    /** Mono font family override (defaults to JetBrains Mono) */
    monoFont?: string;
    /** Display heading tracking */
    displayTracking?: 'tight' | 'normal' | 'wide';
    /** Body leading */
    bodyLeading?: 'relaxed' | 'normal' | 'snug';
    /** Editorial text style modifier */
    editorialStyle?: 'dramatic' | 'refined' | 'technical';
  };
  /** Image treatment specifications */
  imageTreatment: {
    /** Global saturation adjustment (-1 to 1) */
    saturation: number;
    /** Global contrast adjustment (-1 to 1) */
    contrast: number;
    /** Color grading LUT or filter hint */
    grade: 'volcanic' | 'pearlescent' | 'sedimentary' | 'neutral';
    /** Default aspect ratio for campaign images */
    campaignAspect: 'landscape' | 'portrait' | 'square' | 'cinematic';
    /** Product image style */
    productStyle: 'architectural' | 'ethereal' | 'geological';
    /** Whether to apply subtle vignette */
    vignette: boolean;
    /** Image loading placeholder style */
    placeholderStyle: 'solid' | 'gradient' | 'pattern';
  };
  /** Video placeholder specifications */
  videoPlacements: VideoPlacement[];
  /** Campaign hero images (from asset manifest) */
  campaignImages: CampaignImage[];
  /** Motion choreography overrides */
  motion: {
    /** Entrance animation intensity */
    entranceIntensity: 'subtle' | 'moderate' | 'dramatic';
    /** Default stagger interval for card grids */
    staggerInterval: number;
    /** Parallax depth preference */
    parallaxDepth: 1 | 2 | 3;
    /** Scroll reveal threshold */
    revealThreshold: number;
    /** Reduced motion: disable all non-essential motion */
    respectReducedMotion: boolean;
  };
  /** Chrome detailing intensity */
  chrome: {
    /** Edge highlight opacity (0-1) */
    edgeOpacity: number;
    /** Border opacity (0-1) */
    borderOpacity: number;
    /** Gradient intensity (0-1) */
    gradientIntensity: number;
    /** Bevel treatment */
    bevelStyle: 'subtle' | 'pronounced' | 'none';
  };
  /** Glassmorphism intensity */
  glass: {
    /** Background opacity (0-1) */
    bgOpacity: number;
    /** Border opacity (0-1) */
    borderOpacity: number;
    /** Blur amount in pixels */
    blur: number;
  };
}

/**
 * Video placeholder placement definition
 */
export interface VideoPlacement {
  /** Unique identifier for this video slot */
  id: string;
  /** Human-readable label for the placeholder */
  label: string;
  /** Description of intended video content */
  description: string;
  /** Page/section where this video appears */
  location: 'hero' | 'collection-landing' | 'product-gallery' | 'editorial' | 'about' | 'journal';
  /** Collection this video belongs to (null = global) */
  collectionId: 'monolith' | 'lumen' | 'strata' | null;
  /** Aspect ratio for the video container */
  aspectRatio: '16:9' | '4:3' | '3:4' | '9:16' | '1:1' | '21:9' | '16:10' | '4:5';
  /** Minimum duration hint (seconds) */
  minDuration: number;
  /** Maximum duration hint (seconds) */
  maxDuration: number;
  /** Whether audio is expected */
  hasAudio: boolean;
  /** Poster image path (from asset manifest) */
  posterPath: string;
  /** Technical specifications for production */
  specs: {
    resolution: '1080p' | '4K' | '8K';
    frameRate: 24 | 30 | 60;
    codec: 'H.264' | 'H.265' | 'VP9' | 'AV1';
    bitrate: string;
  };
}

/**
 * MONOLITH — Volcanic Darkness
 * Carved from shadow. Single-piece architecture, hardware-free closures.
 * Palette drawn from volcanic mineral: obsidian, basalt, volcanic ash.
 */
const monolithTheme: CollectionTheme = {
  id: 'monolith',
  name: 'MONOLITH',
  atmosphere: 'Volcanic darkness — sculptural forms carved from shadow',
  keywords: [
    'obsidian',
    'basalt',
    'volcanic',
    'monolithic',
    'architectural',
    'hardware-free',
    'single-piece',
    'mineral',
    'shadow',
    'structure',
  ],
  colors: {
    bg: '#0d0c0b',
    surface: '#1a1816',
    surfaceElevated: '#24211e',
    border: '#2f2b27',
    textPrimary: '#f4f1eb',
    textSecondary: '#b8a893',
    textMuted: '#85735a',
    accent: '#be2d1c',
    accentHover: '#9a281b',
    accentSubtle: '#3d1f1a',
    glow: 'rgba(190, 45, 28, 0.15)',
    shadow: 'rgba(13, 12, 11, 0.6)',
    overlay: 'rgba(13, 12, 11, 0.7)',
    focus: '#be2d1c',
  },
  typography: {
    displayFont: '"Playfair Display", Georgia, serif',
    sansFont: '"DM Sans", system-ui, sans-serif',
    monoFont: '"JetBrains Mono", Menlo, monospace',
    displayTracking: 'tight',
    bodyLeading: 'relaxed',
    editorialStyle: 'dramatic',
  },
  imageTreatment: {
    saturation: -0.12,
    contrast: 0.04,
    grade: 'volcanic',
    campaignAspect: 'cinematic',
    productStyle: 'architectural',
    vignette: true,
    placeholderStyle: 'gradient',
  },
  videoPlacements: [
    {
      id: 'monolith-hero',
      label: 'MONOLITH Hero Video',
      description: 'Slow cinematic pan across volcanic basalt formation, hard directional sunlight revealing texture. Model in Obsidian Monolith One-Piece enters frame, continuous strap loop creates leading line. 16:10 frame, full figure with headroom for title overlay.',
      location: 'hero',
      collectionId: 'monolith',
      aspectRatio: '16:10',
      minDuration: 15,
      maxDuration: 30,
      hasAudio: false,
      posterPath: '/images/campaign/solun/monolith-hero-poster.webp',
      specs: {
        resolution: '4K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '25 Mbps',
      },
    },
    {
      id: 'monolith-collection-landing',
      label: 'MONOLITH Collection Landing Video',
      description: 'Model in Obsidian Monolith One-Piece against volcanic basalt. Hard directional sunlight rakes across garment architecture and rock texture. Continuous strap loop creates leading line across frame. Subtle camera drift.',
      location: 'collection-landing',
      collectionId: 'monolith',
      aspectRatio: '16:10',
      minDuration: 10,
      maxDuration: 20,
      hasAudio: false,
      posterPath: '/images/campaign/solun/monolith-collection-landing-poster.webp',
      specs: {
        resolution: '4K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '20 Mbps',
      },
    },
    {
      id: 'monolith-product-gallery',
      label: 'MONOLITH Product Gallery Video',
      description: '360° orbital view of Monolith One in Obsidian. Camera circles at fixed radius, revealing single-piece construction, internal bonded architecture, self-forming strap loop. No hardware visible. Clean loop.',
      location: 'product-gallery',
      collectionId: 'monolith',
      aspectRatio: '4:5',
      minDuration: 8,
      maxDuration: 12,
      hasAudio: false,
      posterPath: '/images/products/monolith-one/obsidian-gallery-poster.webp',
      specs: {
        resolution: '1080p',
        frameRate: 30,
        codec: 'H.264',
        bitrate: '15 Mbps',
      },
    },
    {
      id: 'monolith-editorial-detail',
      label: 'MONOLITH Editorial Detail Video',
      description: 'Extreme close-up: regenerative ECONYL® fiber texture, bonded seam architecture, strap loop transition. Macro lens, shallow depth of field. Volcanic mineral color story.',
      location: 'editorial',
      collectionId: 'monolith',
      aspectRatio: '1:1',
      minDuration: 5,
      maxDuration: 10,
      hasAudio: false,
      posterPath: '/images/editorial/monolith-detail-poster.webp',
      specs: {
        resolution: '4K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '30 Mbps',
      },
    },
  ],
  campaignImages: [
    {
      src: '/images/campaign/solun/monolith-collection-hero.webp',
      alt: 'Monolith collection landing — model in obsidian Monolith One-Piece against volcanic basalt, hard directional sunlight revealing garment architecture and rock texture, continuous strap loop creates leading line across frame, 16:10 frame allows full figure with headroom for collection title overlay',
      collectionId: 'monolith',
      type: 'hero',
      aspectRatio: 'landscape',
    },
    {
      src: '/images/campaign/solun/monolith-editorial-1.webp',
      alt: 'Monolith editorial — detail of continuous strap loop architecture against basalt, macro perspective showing regenerative ECONYL® fiber structure',
      collectionId: 'monolith',
      type: 'editorial',
      aspectRatio: 'portrait',
    },
    {
      src: '/images/campaign/solun/monolith-editorial-2.webp',
      alt: 'Monolith editorial — model in Basalt Monolith Two, asymmetric one-shoulder drape, migrating strap architecture visible, low-back silhouette, volcanic landscape background',
      collectionId: 'monolith',
      type: 'editorial',
      aspectRatio: 'landscape',
    },
    {
      src: '/images/products/monolith-one/obsidian-hero.jpg',
      alt: 'Monolith One in Obsidian — front view on model, single-piece construction, internal bonded architecture, continuous strap loop',
      collectionId: 'monolith',
      type: 'product',
      aspectRatio: 'portrait',
    },
  ],
  motion: {
    entranceIntensity: 'dramatic',
    staggerInterval: 100,
    parallaxDepth: 3,
    revealThreshold: 0.1,
    respectReducedMotion: true,
  },
  chrome: {
    edgeOpacity: 0.18,
    borderOpacity: 0.08,
    gradientIntensity: 0.6,
    bevelStyle: 'subtle',
  },
  glass: {
    bgOpacity: 0.06,
    borderOpacity: 0.12,
    blur: 20,
  },
};

/**
 * LUMEN — Light as Structure
 * Translucent layers, refractive edges, color story of dawn on water.
 * Fabric that catches and releases light with every movement.
 */
const lumenTheme: CollectionTheme = {
  id: 'lumen',
  name: 'LUMEN',
  atmosphere: 'Light as structure — translucence, refraction, pearlescent dawn',
  keywords: [
    'pearl',
    'mist',
    'frost',
    'refractive',
    'translucent',
    'pearlescent',
    'dawn',
    'water',
    'light',
    'ethereal',
    'double-layer',
    'optical',
  ],
  colors: {
    bg: '#fcfbf7',
    surface: '#fefefe',
    surfaceElevated: '#ffffff',
    border: '#eee8dd',
    textPrimary: '#1e1e1e',
    textSecondary: '#585858',
    textMuted: '#848484',
    accent: '#c4b08a',
    accentHover: '#b09a6e',
    accentSubtle: '#f0ebe0',
    glow: 'rgba(196, 176, 138, 0.2)',
    shadow: 'rgba(30, 30, 30, 0.06)',
    overlay: 'rgba(252, 251, 247, 0.8)',
    focus: '#c4b08a',
  },
  typography: {
    displayFont: '"Playfair Display", Georgia, serif',
    sansFont: '"DM Sans", system-ui, sans-serif',
    monoFont: '"JetBrains Mono", Menlo, monospace',
    displayTracking: 'wide',
    bodyLeading: 'relaxed',
    editorialStyle: 'refined',
  },
  imageTreatment: {
    saturation: -0.08,
    contrast: 0.02,
    grade: 'pearlescent',
    campaignAspect: 'landscape',
    productStyle: 'ethereal',
    vignette: false,
    placeholderStyle: 'gradient',
  },
  videoPlacements: [
    {
      id: 'lumen-hero',
      label: 'LUMEN Hero Video',
      description: 'Model in Pearl Lumen Refractive One-Piece at water\'s edge. Soft diffuse morning light. Double-layer refractive mesh visible with inner opaque silhouette through outer veil. Perfect mirror water reflection. 16:10 frame with pale architectural pool environment.',
      location: 'hero',
      collectionId: 'lumen',
      aspectRatio: '16:10',
      minDuration: 15,
      maxDuration: 30,
      hasAudio: true,
      posterPath: '/images/campaign/solun/lumen-hero-poster.webp',
      specs: {
        resolution: '4K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '25 Mbps',
      },
    },
    {
      id: 'lumen-collection-landing',
      label: 'LUMEN Collection Landing Video',
      description: 'Gentle camera float through architectural pool environment. Model in Pearl Lumen One moves through shallow water. Refractive mesh catches and bends light. Double-layer construction visible. Mirror-perfect reflections.',
      location: 'collection-landing',
      collectionId: 'lumen',
      aspectRatio: '16:10',
      minDuration: 12,
      maxDuration: 22,
      hasAudio: true,
      posterPath: '/images/campaign/solun/lumen-collection-landing-poster.webp',
      specs: {
        resolution: '4K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '20 Mbps',
      },
    },
    {
      id: 'lumen-product-gallery',
      label: 'LUMEN Product Gallery Video',
      description: 'Lumen One in Pearl — slow rotation showing double-layer translucent mesh. Light passes through, bends, exits transformed. Refractive edge finishing visible. No lining — layer is the structure. Clean seamless loop.',
      location: 'product-gallery',
      collectionId: 'lumen',
      aspectRatio: '4:5',
      minDuration: 8,
      maxDuration: 12,
      hasAudio: false,
      posterPath: '/images/products/lumen-one/pearl-gallery-poster.webp',
      specs: {
        resolution: '1080p',
        frameRate: 30,
        codec: 'H.264',
        bitrate: '15 Mbps',
      },
    },
    {
      id: 'lumen-editorial-refraction',
      label: 'LUMEN Editorial Refraction Video',
      description: 'Macro study of refractive mesh: light bending through double layers, caustic patterns on skin, edge finishing catching morning light. Pearl/Mist/Frost color story.',
      location: 'editorial',
      collectionId: 'lumen',
      aspectRatio: '1:1',
      minDuration: 6,
      maxDuration: 12,
      hasAudio: false,
      posterPath: '/images/editorial/lumen-refraction-poster.webp',
      specs: {
        resolution: '4K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '30 Mbps',
      },
    },
  ],
  campaignImages: [
    {
      src: '/images/campaign/solun/lumen-collection-hero.webp',
      alt: 'Lumen collection landing — model in pearl Lumen Refractive One-Piece at water\'s edge, soft diffuse morning light, double-layer refractive mesh visible with inner opaque silhouette through outer veil, perfect mirror water reflection, 16:10 frame with pale architectural pool environment',
      collectionId: 'lumen',
      type: 'hero',
      aspectRatio: 'landscape',
    },
    {
      src: '/images/campaign/solun/lumen-editorial-1.webp',
      alt: 'Lumen editorial — macro detail of double-layer refractive mesh, light caustics on skin, pearlescent edge finishing',
      collectionId: 'lumen',
      type: 'editorial',
      aspectRatio: 'portrait',
    },
    {
      src: '/images/campaign/solun/lumen-editorial-2.webp',
      alt: 'Lumen editorial — model in Morning Mist Lumen Two, continuous halter-to-bodice construction, self-anchoring neck band, open back architecture, architectural pool reflection',
      collectionId: 'lumen',
      type: 'editorial',
      aspectRatio: 'landscape',
    },
    {
      src: '/images/products/lumen-one/pearl-hero.jpg',
      alt: 'Lumen One in Pearl — front view on model, double-layer translucent regenerative mesh, refractive edge finishing',
      collectionId: 'lumen',
      type: 'product',
      aspectRatio: 'portrait',
    },
  ],
  motion: {
    entranceIntensity: 'moderate',
    staggerInterval: 80,
    parallaxDepth: 2,
    revealThreshold: 0.15,
    respectReducedMotion: true,
  },
  chrome: {
    edgeOpacity: 0.12,
    borderOpacity: 0.06,
    gradientIntensity: 0.4,
    bevelStyle: 'subtle',
  },
  glass: {
    bgOpacity: 0.08,
    borderOpacity: 0.15,
    blur: 30,
  },
};

/**
 * STRATA — Sedimentary Time
 * Layered construction, tonal depth, hardware inspired by geological folding.
 * The most technical collection — built for motion, shaped by time.
 */
const strataTheme: CollectionTheme = {
  id: 'strata',
  name: 'STRATA',
  atmosphere: 'Sedimentary logic — layered formations, geological folding, terracotta depth',
  keywords: [
    'terracotta',
    'ochre',
    'sienna',
    'sedimentary',
    'layered',
    'geological',
    'folding',
    'stratification',
    'brass',
    'oxidized',
    'technical',
    'motion',
    'ribbed',
    'tonal',
  ],
  colors: {
    bg: '#1a1411',
    surface: '#28201c',
    surfaceElevated: '#342a24',
    border: '#4a3d33',
    textPrimary: '#f4f1eb',
    textSecondary: '#d5cbbd',
    textMuted: '#b8a893',
    accent: '#be2d1c',
    accentHover: '#d45a3d',
    accentSubtle: '#3d1f1a',
    glow: 'rgba(190, 45, 28, 0.12)',
    shadow: 'rgba(26, 20, 17, 0.7)',
    overlay: 'rgba(26, 20, 17, 0.75)',
    focus: '#be2d1c',
  },
  typography: {
    displayFont: '"Playfair Display", Georgia, serif',
    sansFont: '"DM Sans", system-ui, sans-serif',
    monoFont: '"JetBrains Mono", Menlo, monospace',
    displayTracking: 'normal',
    bodyLeading: 'normal',
    editorialStyle: 'technical',
  },
  imageTreatment: {
    saturation: 0.02,
    contrast: 0.06,
    grade: 'sedimentary',
    campaignAspect: 'cinematic',
    productStyle: 'geological',
    vignette: true,
    placeholderStyle: 'pattern',
  },
  videoPlacements: [
    {
      id: 'strata-hero',
      label: 'STRATA Hero Video',
      description: 'Model in Terracotta Strata Layered One-Piece against sedimentary sandstone pool. Golden hour side-light raking across three distinct rib weights. Hand-oxidized brass hardware visible at side seams and strap slides. 16:10 frame with geological layering echoing garment bands.',
      location: 'hero',
      collectionId: 'strata',
      aspectRatio: '16:10',
      minDuration: 15,
      maxDuration: 30,
      hasAudio: false,
      posterPath: '/images/campaign/solun/strata-hero-poster.webp',
      specs: {
        resolution: '4K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '25 Mbps',
      },
    },
    {
      id: 'strata-collection-landing',
      label: 'STRATA Collection Landing Video',
      description: 'Camera tracks parallel to sedimentary rock face. Model in Terracotta Strata One moves through frame. Three tonal rib bands fold into each other. Oxidized brass hardware catches golden hour light. Geological layering echoes garment construction.',
      location: 'collection-landing',
      collectionId: 'strata',
      aspectRatio: '16:10',
      minDuration: 12,
      maxDuration: 22,
      hasAudio: false,
      posterPath: '/images/campaign/solun/strata-collection-landing-poster.webp',
      specs: {
        resolution: '4K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '20 Mbps',
      },
    },
    {
      id: 'strata-product-gallery',
      label: 'STRATA Product Gallery Video',
      description: 'Strata One in Terracotta — orbital view revealing three-layer tonal ribbed construction. Hand-oxidized cast brass hardware at strap slides and side seams. Adjustable strap architecture demonstrated. Fold logic visible.',
      location: 'product-gallery',
      collectionId: 'strata',
      aspectRatio: '4:5',
      minDuration: 10,
      maxDuration: 15,
      hasAudio: false,
      posterPath: '/images/products/strata-one/terracotta-gallery-poster.webp',
      specs: {
        resolution: '1080p',
        frameRate: 30,
        codec: 'H.264',
        bitrate: '15 Mbps',
      },
    },
    {
      id: 'strata-editorial-hardware',
      label: 'STRATA Editorial Hardware Video',
      description: 'Macro study of hand-oxidized cast brass hardware: center clasp, strap slides, side seam details. Oxidation patina variation. Brass against terracotta/ochre/sienna ribbed fabric. Technical precision.',
      location: 'editorial',
      collectionId: 'strata',
      aspectRatio: '1:1',
      minDuration: 5,
      maxDuration: 10,
      hasAudio: false,
      posterPath: '/images/editorial/strata-hardware-poster.webp',
      specs: {
        resolution: '4K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '30 Mbps',
      },
    },
  ],
  campaignImages: [
    {
      src: '/images/campaign/solun/strata-collection-hero.webp',
      alt: 'Strata collection landing — model in terracotta/sienna/ochre Strata Layered One-Piece against sedimentary sandstone pool, golden hour side-light raking across three distinct rib weights, hand-oxidized brass hardware visible at side seams and strap slides, 16:10 frame with geological layering echoing garment bands',
      collectionId: 'strata',
      type: 'hero',
      aspectRatio: 'landscape',
    },
    {
      src: '/images/campaign/solun/strata-editorial-1.webp',
      alt: 'Strata editorial — detail of three-layer tonal ribbed construction, hand-oxidized cast brass hardware at strap slide, folded waistband architecture',
      collectionId: 'strata',
      type: 'editorial',
      aspectRatio: 'portrait',
    },
    {
      src: '/images/campaign/solun/strata-editorial-2.webp',
      alt: 'Strata editorial — model in Burnt Sienna Strata Two, internal boning channels visible, hand-oxidized brass center clasp, removable strap option, strapless architecture, sedimentary pool background',
      collectionId: 'strata',
      type: 'editorial',
      aspectRatio: 'landscape',
    },
    {
      src: '/images/products/strata-one/terracotta-hero.jpg',
      alt: 'Strata One in Terracotta — front view on model, three-layer tonal ribbed construction, hand-oxidized cast brass hardware, adjustable strap architecture',
      collectionId: 'strata',
      type: 'product',
      aspectRatio: 'portrait',
    },
  ],
  motion: {
    entranceIntensity: 'moderate',
    staggerInterval: 100,
    parallaxDepth: 2,
    revealThreshold: 0.1,
    respectReducedMotion: true,
  },
  chrome: {
    edgeOpacity: 0.15,
    borderOpacity: 0.1,
    gradientIntensity: 0.5,
    bevelStyle: 'pronounced',
  },
  glass: {
    bgOpacity: 0.05,
    borderOpacity: 0.1,
    blur: 16,
  },
};

/**
 * All collection themes indexed by ID
 */
export const COLLECTION_THEMES: Record<CollectionTheme['id'], CollectionTheme> = {
  monolith: monolithTheme,
  lumen: lumenTheme,
  strata: strataTheme,
};

/**
 * Get a collection theme by ID
 */
export function getCollectionTheme(id: CollectionTheme['id']): CollectionTheme {
  return COLLECTION_THEMES[id];
}

/**
 * Get all collection themes as an array
 */
export function getAllCollectionThemes(): CollectionTheme[] {
  return Object.values(COLLECTION_THEMES);
}

/**
 * Get video placements for a specific collection (or all if null)
 */
export function getVideoPlacements(collectionId: CollectionTheme['id'] | null = null): VideoPlacement[] {
  const themes = collectionId ? [COLLECTION_THEMES[collectionId]] : Object.values(COLLECTION_THEMES);
  return themes.flatMap(theme => theme.videoPlacements);
}

/**
 * Get campaign images for a specific collection
 */
export function getCampaignImages(collectionId: CollectionTheme['id']): CampaignImage[] {
  return COLLECTION_THEMES[collectionId].campaignImages;
}

/**
 * Get the default/global theme (used for non-collection pages: home, journal, about, checkout)
 */
export const DEFAULT_THEME: CollectionTheme = {
  id: 'lumen', // Default to LUMEN as neutral base
  name: 'SOLUN',
  atmosphere: 'Architectural swimwear — sculptural forms, regenerative fabrics',
  keywords: ['architectural', 'regenerative', 'sculptural', 'modern', 'silhouette'],
  colors: {
    bg: '#faf9f6',
    surface: '#f4f1eb',
    surfaceElevated: '#faf9f6',
    border: '#e8e2d8',
    textPrimary: '#28211c',
    textSecondary: '#85735a',
    textMuted: '#b8a893',
    accent: '#4a3f36',
    accentHover: '#28211c',
    accentSubtle: '#f4f1eb',
    glow: 'rgba(74, 63, 54, 0.08)',
    shadow: 'rgba(40, 33, 28, 0.06)',
    overlay: 'rgba(250, 249, 246, 0.9)',
    focus: '#4a3f36',
  },
  typography: {
    displayFont: '"Playfair Display", Georgia, serif',
    sansFont: '"DM Sans", system-ui, sans-serif',
    monoFont: '"JetBrains Mono", Menlo, monospace',
    displayTracking: 'normal',
    bodyLeading: 'normal',
    editorialStyle: 'refined',
  },
  imageTreatment: {
    saturation: 0,
    contrast: 0,
    grade: 'neutral',
    campaignAspect: 'landscape',
    productStyle: 'architectural',
    vignette: false,
    placeholderStyle: 'solid',
  },
  videoPlacements: [
    {
      id: 'global-hero',
      label: 'SOLUN Global Hero Video',
      description: 'Brand film: all three collections in sequence — Monolith volcanic, Lumen aquatic, Strata geological. Unified by regenerative ECONYL® thread. Architectural typography overlays. 21:9 cinematic.',
      location: 'hero',
      collectionId: null,
      aspectRatio: '21:9',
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
    {
      id: 'about-brand-film',
      label: 'About Page Brand Film',
      description: 'Documentary-style: Portugal/Italy manufacturing, regenerative ECONYL® process, designer interviews, material research, hardware casting. 16:9.',
      location: 'about',
      collectionId: null,
      aspectRatio: '16:9',
      minDuration: 60,
      maxDuration: 180,
      hasAudio: true,
      posterPath: '/images/editorial/about-brand-film-poster.webp',
      specs: {
        resolution: '4K',
        frameRate: 24,
        codec: 'H.265',
        bitrate: '30 Mbps',
      },
    },
    {
      id: 'journal-editorial',
      label: 'Journal Editorial Video',
      description: 'Looped ambient: textile detail, light on water, rock texture, brass oxidation. No narrative — pure atmosphere. 4:3 vertical for article embeds.',
      location: 'journal',
      collectionId: null,
      aspectRatio: '3:4',
      minDuration: 10,
      maxDuration: 30,
      hasAudio: false,
      posterPath: '/images/editorial/journal-ambient-poster.webp',
      specs: {
        resolution: '1080p',
        frameRate: 24,
        codec: 'H.264',
        bitrate: '10 Mbps',
      },
    },
  ],
  campaignImages: [],
  motion: {
    entranceIntensity: 'moderate',
    staggerInterval: 80,
    parallaxDepth: 1,
    revealThreshold: 0.15,
    respectReducedMotion: true,
  },
  chrome: {
    edgeOpacity: 0.1,
    borderOpacity: 0.06,
    gradientIntensity: 0.3,
    bevelStyle: 'subtle',
  },
  glass: {
    bgOpacity: 0.07,
    borderOpacity: 0.12,
    blur: 24,
  },
};