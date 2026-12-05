import type { CampaignImage, ProductImage } from '../types/index.ts';

/**
 * Asset Manifest — SOLUN Luxury Swimwear
 *
 * Centralized typed manifest mapping actual files to intended components.
 * This serves as the single source of truth for all media assets.
 */

export interface AssetManifest {
  /** Global brand assets */
  brand: BrandAssets;
  /** Collection-specific assets */
  collections: CollectionAssets;
  /** Product images indexed by product ID */
  products: Record<string, ProductAssets>;
  /** Campaign/editorial images */
  campaign: CampaignAssets;
  /** Video assets (to be populated as videos are generated) */
  videos: VideoAssets;
}

export interface BrandAssets {
  logo: {
    primary: string;
    favicon: string;
    social: string;
  };
  icons: {
    cart: string;
    wishlist: string;
    search: string;
    user: string;
    close: string;
    chevronLeft: string;
    chevronRight: string;
  };
  placeholder: {
    image: string;
    product: string;
    hero: string;
  };
}

export interface CollectionAssets {
  monolith: CollectionAssetGroup;
  lumen: CollectionAssetGroup;
  strata: CollectionAssetGroup;
}

export interface CollectionAssetGroup {
  heroImage: string;
  heroAlt: string;
  editorials: EditorialAsset[];
  iconography: string[];
  textureOverlays: string[];
}

export interface EditorialAsset {
  id: string;
  src: string;
  alt: string;
  type: 'editorial' | 'detail' | 'process' | 'environment';
  collectionId: 'monolith' | 'lumen' | 'strata';
  aspectRatio: 'landscape' | 'portrait' | 'square';
}

export interface ProductAssets {
  heroImages: ProductImage[];
  galleryImages: ProductImage[];
  detailImages: ProductImage[];
  flatLays: ProductImage[];
  modelImages: ProductImage[];
  videos: ProductVideo[];
}

export interface ProductVideo {
  id: string;
  src: string;
  poster: string;
  alt: string;
  duration: number;
  type: 'hero' | 'gallery' | 'detail';
}

export interface CampaignAssets {
  heroImages: CampaignImage[];
  editorialSeries: EditorialSeries[];
  environmental: EnvironmentalSeries[];
}

export interface EditorialSeries {
  id: string;
  title: string;
  description: string;
  images: CampaignImage[];
  collectionId: 'monolith' | 'lumen' | 'strata';
}

export interface EnvironmentalSeries {
  id: string;
  title: string;
  description: string;
  images: CampaignImage[];
  collectionId: 'monolith' | 'lumen' | 'strata';
  environment: 'volcanic' | 'aquatic' | 'sedimentary' | 'architectural';
}

export interface VideoAssets {
  global: GlobalVideo[];
  collections: CollectionVideoMap;
  products: Record<string, ProductVideoCollection>;
}

export interface GlobalVideo {
  id: string;
  title: string;
  src: string;
  poster: string;
  description: string;
  location: 'hero' | 'about' | 'journal' | 'footer';
  duration: number;
  hasAudio: boolean;
}

export interface CollectionVideoMap {
  monolith: CollectionVideo;
  lumen: CollectionVideo;
  strata: CollectionVideo;
}

export interface CollectionVideo {
  hero: VideoAssetRef;
  landing: VideoAssetRef;
}

export interface ProductVideoCollection {
  hero: VideoAssetRef;
  gallery?: VideoAssetRef;
  detail?: VideoAssetRef;
}

export interface VideoAssetRef {
  src: string;
  poster: string;
  description: string;
  duration: number;
  hasAudio: boolean;
  specifications: {
    resolution: '1080p' | '4K' | '8K';
    frameRate: 24 | 30 | 60;
    codec: 'H.264' | 'H.265' | 'VP9' | 'AV1';
    bitrate: string;
  };
}

/**
 * Asset manifest instance
 * All paths are relative to /public/
 */
export const ASSET_MANIFEST: AssetManifest = {
  brand: {
    logo: {
      primary: '/images/logo/logo-primary.svg',
      favicon: '/favicon.ico',
      social: '/images/logo/social-logo.svg',
    },
    icons: {
      cart: '/images/icons/cart.svg',
      wishlist: '/images/icons/wishlist.svg',
      search: '/images/icons/search.svg',
      user: '/images/icons/user.svg',
      close: '/images/icons/close.svg',
      chevronLeft: '/images/icons/chevron-left.svg',
      chevronRight: '/images/icons/chevron-right.svg',
    },
    placeholder: {
      image: '/images/placeholder-image.svg',
      product: '/images/placeholder-product.svg',
      hero: '/images/placeholder-hero.svg',
    },
  },

  collections: {
    monolith: {
      heroImage: '/images/campaign/solun/monolith-collection-hero.webp',
      heroAlt: 'Monolith collection hero — model in obsidian Monolith One-Piece against volcanic basalt',
      editorials: [
        {
          id: 'monolith-editorial-01',
          src: '/images/campaign/solun/monolith-editorial-1.webp',
          alt: 'Monolith editorial — detail of continuous strap loop architecture against basalt',
          type: 'editorial',
          collectionId: 'monolith',
          aspectRatio: 'portrait',
        },
        {
          id: 'monolith-editorial-02',
          src: '/images/campaign/solun/monolith-editorial-2.webp',
          alt: 'Monolith editorial — asymmetric architecture, one-shoulder drape, low-back silhouette',
          type: 'editorial',
          collectionId: 'monolith',
          aspectRatio: 'landscape',
        },
      ],
      iconography: [
        '/images/monolith/strap-loop.svg',
        '/images/monolith/bonded-seam.svg',
        '/images/monolith/hardware-free.svg',
      ],
      textureOverlays: [
        '/images/monolith/texture-obsidian.png',
        '/images/monolith/texture-basalt.png',
        '/images/monolith/texture-ash.png',
      ],
    },

    lumen: {
      heroImage: '/images/campaign/solun/lumen-collection-hero.webp',
      heroAlt: 'Lumen collection hero — model in pearl Lumen Refractive One-Piece at water\'s edge',
      editorials: [
        {
          id: 'lumen-editorial-01',
          src: '/images/campaign/solun/lumen-editorial-1.webp',
          alt: 'Lumen editorial — macro detail of double-layer refractive mesh, light caustics',
          type: 'editorial',
          collectionId: 'lumen',
          aspectRatio: 'portrait',
        },
        {
          id: 'lumen-editorial-02',
          src: '/images/campaign/solun/lumen-editorial-2.webp',
          alt: 'Lumen editorial — continuous halter-to-bodice construction, open back architecture',
          type: 'editorial',
          collectionId: 'lumen',
          aspectRatio: 'landscape',
        },
      ],
      iconography: [
        '/images/lumen/refractive-edge.svg',
        '/images/lumen/light-path.svg',
        '/images/lumen/translucence.svg',
      ],
      textureOverlays: [
        '/images/lumen/texture-pearl.png',
        '/images/lumen/texture-mist.png',
        '/images/lumen/texture-frost.png',
      ],
    },

    strata: {
      heroImage: '/images/campaign/solun/strata-collection-hero.webp',
      heroAlt: 'Strata collection hero — model in terracotta Strata Layered One-Piece against sedimentary pool',
      editorials: [
        {
          id: 'strata-editorial-01',
          src: '/images/campaign/solun/strata-editorial-1.webp',
          alt: 'Strata editorial — detail of three-layer tonal ribbed construction, brass hardware',
          type: 'editorial',
          collectionId: 'strata',
          aspectRatio: 'portrait',
        },
        {
          id: 'strata-editorial-02',
          src: '/images/campaign/solun/strata-editorial-2.webp',
          alt: 'Strata editorial — internal boning channels, oxidized brass center clasp, strapless architecture',
          type: 'editorial',
          collectionId: 'strata',
          aspectRatio: 'landscape',
        },
      ],
      iconography: [
        '/images/strata/technical-fold.svg',
        '/images/strata/oxidized-brass.svg',
        '/images/strata/ribbed-structure.svg',
      ],
      textureOverlays: [
        '/images/strata/texture-terracotta.png',
        '/images/strata/texture-ochre.png',
        '/images/strata/texture-sienna.png',
      ],
    },
  },

  products: {
    'monolith-one': {
      heroImages: [
        { src: '/images/products/monolith-one/obsidian-hero.jpg', alt: 'Monolith One in Obsidian — front view', type: 'hero' },
      ],
      galleryImages: [
        { src: '/images/products/monolith-one/obsidian-hero.jpg', alt: 'Front view on model', type: 'hero' },
        { src: '/images/products/monolith-one/obsidian-back.jpg', alt: 'Back view on model', type: 'back' },
        { src: '/images/products/monolith-one/obsidian-detail.jpg', alt: 'Fabric and construction detail', type: 'detail' },
        { src: '/images/products/monolith-one/obsidian-flat.jpg', alt: 'Flat lay product shot', type: 'flat' },
      ],
      detailImages: [
        { src: '/images/products/monolith-one/obsidian-detail.jpg', alt: 'Bonded seam architecture detail', type: 'detail' },
        { src: '/images/products/monolith-one/obsidian-detail2.jpg', alt: 'Strap loop transition', type: 'detail' },
      ],
      flatLays: [
        { src: '/images/products/monolith-one/obsidian-flat.jpg', alt: 'Flat lay on neutral background', type: 'flat' },
      ],
      modelImages: [
        { src: '/images/products/monolith-one/obsidian-hero.jpg', alt: 'Model wearing Monolith One', type: 'model' },
        { src: '/images/products/monolith-one/obsidian-back.jpg', alt: 'Model back view', type: 'model' },
      ],
      videos: [
        {
          id: 'monolith-one-hero',
          src: '/videos/products/monolith-one-hero.mp4',
          poster: '/images/products/monolith-one/obsidian-hero-poster.jpg',
          alt: '360° view of Monolith One in Obsidian',
          duration: 8,
          type: 'hero',
        },
      ],
    },

    'monolith-two': {
      heroImages: [
        { src: '/images/products/monolith-two/obsidian-hero.jpg', alt: 'Monolith Two in Obsidian', type: 'hero' },
      ],
      galleryImages: [
        { src: '/images/products/monolith-two/obsidian-hero.jpg', alt: 'Front view', type: 'hero' },
        { src: '/images/products/monolith-two/obsidian-back.jpg', alt: 'Back view', type: 'back' },
        { src: '/images/products/monolith-two/obsidian-detail.jpg', alt: 'Detail', type: 'detail' },
        { src: '/images/products/monolith-two/obsidian-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      detailImages: [],
      flatLays: [
        { src: '/images/products/monolith-two/obsidian-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      modelImages: [],
      videos: [
        {
          id: 'monolith-two-hero',
          src: '/videos/products/monolith-two-hero.mp4',
          poster: '/images/products/monolith-two/obsidian-hero-poster.jpg',
          alt: '360° view of Monolith Two',
          duration: 8,
          type: 'hero',
        },
      ],
    },

    'monolith-three': {
      heroImages: [
        { src: '/images/products/monolith-three/obsidian-hero.jpg', alt: 'Monolith Three in Obsidian', type: 'hero' },
      ],
      galleryImages: [
        { src: '/images/products/monolith-three/obsidian-hero.jpg', alt: 'Front view', type: 'hero' },
        { src: '/images/products/monolith-three/obsidian-back.jpg', alt: 'Back view', type: 'back' },
        { src: '/images/products/monolith-three/obsidian-detail.jpg', alt: 'Detail', type: 'detail' },
        { src: '/images/products/monolith-three/obsidian-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      detailImages: [],
      flatLays: [
        { src: '/images/products/monolith-three/obsidian-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      modelImages: [],
      videos: [
        {
          id: 'monolith-three-hero',
          src: '/videos/products/monolith-three-hero.mp4',
          poster: '/images/products/monolith-three/obsidian-hero-poster.jpg',
          alt: '360° view of Monolith Three',
          duration: 8,
          type: 'hero',
        },
      ],
    },

    'lumen-one': {
      heroImages: [
        { src: '/images/products/lumen-one/pearl-hero.jpg', alt: 'Lumen One in Pearl', type: 'hero' },
      ],
      galleryImages: [
        { src: '/images/products/lumen-one/pearl-hero.jpg', alt: 'Front view', type: 'hero' },
        { src: '/images/products/lumen-one/pearl-back.jpg', alt: 'Back view', type: 'back' },
        { src: '/images/products/lumen-one/pearl-detail.jpg', alt: 'Detail', type: 'detail' },
        { src: '/images/products/lumen-one/pearl-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      detailImages: [],
      flatLays: [
        { src: '/images/products/lumen-one/pearl-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      modelImages: [],
      videos: [
        {
          id: 'lumen-one-hero',
          src: '/videos/products/lumen-one-hero.mp4',
          poster: '/images/products/lumen-one/pearl-hero-poster.jpg',
          alt: '360° view of Lumen One',
          duration: 8,
          type: 'hero',
        },
      ],
    },

    'lumen-two': {
      heroImages: [
        { src: '/images/products/lumen-two/pearl-hero.jpg', alt: 'Lumen Two in Pearl', type: 'hero' },
      ],
      galleryImages: [
        { src: '/images/products/lumen-two/pearl-hero.jpg', alt: 'Front view', type: 'hero' },
        { src: '/images/products/lumen-two/pearl-back.jpg', alt: 'Back view', type: 'back' },
        { src: '/images/products/lumen-two/pearl-detail.jpg', alt: 'Detail', type: 'detail' },
        { src: '/images/products/lumen-two/pearl-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      detailImages: [],
      flatLays: [
        { src: '/images/products/lumen-two/pearl-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      modelImages: [],
      videos: [
        {
          id: 'lumen-two-hero',
          src: '/videos/products/lumen-two-hero.mp4',
          poster: '/images/products/lumen-two/pearl-hero-poster.jpg',
          alt: '360° view of Lumen Two',
          duration: 8,
          type: 'hero',
        },
      ],
    },

    'lumen-three': {
      heroImages: [
        { src: '/images/products/lumen-three/pearl-hero.jpg', alt: 'Lumen Three in Pearl', type: 'hero' },
      ],
      galleryImages: [
        { src: '/images/products/lumen-three/pearl-hero.jpg', alt: 'Front view', type: 'hero' },
        { src: '/images/products/lumen-three/pearl-back.jpg', alt: 'Back view', type: 'back' },
        { src: '/images/products/lumen-three/pearl-detail.jpg', alt: 'Detail', type: 'detail' },
        { src: '/images/products/lumen-three/pearl-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      detailImages: [],
      flatLays: [
        { src: '/images/products/lumen-three/pearl-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      modelImages: [],
      videos: [
        {
          id: 'lumen-three-hero',
          src: '/videos/products/lumen-three-hero.mp4',
          poster: '/images/products/lumen-three/pearl-hero-poster.jpg',
          alt: '360° view of Lumen Three',
          duration: 8,
          type: 'hero',
        },
      ],
    },

    'strata-one': {
      heroImages: [
        { src: '/images/products/strata-one/terracotta-hero.jpg', alt: 'Strata One in Terracotta', type: 'hero' },
      ],
      galleryImages: [
        { src: '/images/products/strata-one/terracotta-hero.jpg', alt: 'Front view', type: 'hero' },
        { src: '/images/products/strata-one/terracotta-back.jpg', alt: 'Back view', type: 'back' },
        { src: '/images/products/strata-one/terracotta-detail.jpg', alt: 'Detail', type: 'detail' },
        { src: '/images/products/strata-one/terracotta-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      detailImages: [],
      flatLays: [
        { src: '/images/products/strata-one/terracotta-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      modelImages: [],
      videos: [
        {
          id: 'strata-one-hero',
          src: '/videos/products/strata-one-hero.mp4',
          poster: '/images/products/strata-one/terracotta-hero-poster.jpg',
          alt: '360° view of Strata One',
          duration: 8,
          type: 'hero',
        },
      ],
    },

    'strata-two': {
      heroImages: [
        { src: '/images/products/strata-two/terracotta-hero.jpg', alt: 'Strata Two in Terracotta', type: 'hero' },
      ],
      galleryImages: [
        { src: '/images/products/strata-two/terracotta-hero.jpg', alt: 'Front view', type: 'hero' },
        { src: '/images/products/strata-two/terracotta-back.jpg', alt: 'Back view', type: 'back' },
        { src: '/images/products/strata-two/terracotta-detail.jpg', alt: 'Detail', type: 'detail' },
        { src: '/images/products/strata-two/terracotta-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      detailImages: [],
      flatLays: [
        { src: '/images/products/strata-two/terracotta-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      modelImages: [],
      videos: [
        {
          id: 'strata-two-hero',
          src: '/videos/products/strata-two-hero.mp4',
          poster: '/images/products/strata-two/terracotta-hero-poster.jpg',
          alt: '360° view of Strata Two',
          duration: 8,
          type: 'hero',
        },
      ],
    },

    'strata-three': {
      heroImages: [
        { src: '/images/products/strata-three/terracotta-hero.jpg', alt: 'Strata Three in Terracotta', type: 'hero' },
      ],
      galleryImages: [
        { src: '/images/products/strata-three/terracotta-hero.jpg', alt: 'Front view', type: 'hero' },
        { src: '/images/products/strata-three/terracotta-back.jpg', alt: 'Back view', type: 'back' },
        { src: '/images/products/strata-three/terracotta-detail.jpg', alt: 'Detail', type: 'detail' },
        { src: '/images/products/strata-three/terracotta-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      detailImages: [],
      flatLays: [
        { src: '/images/products/strata-three/terracotta-flat.jpg', alt: 'Flat lay', type: 'flat' },
      ],
      modelImages: [],
      videos: [
        {
          id: 'strata-three-hero',
          src: '/videos/products/strata-three-hero.mp4',
          poster: '/images/products/strata-three/terracotta-hero-poster.jpg',
          alt: '360° view of Strata Three',
          duration: 8,
          type: 'hero',
        },
      ],
    },
  },

  campaign: {
    heroImages: [
      {
        src: '/images/campaign/solun/global-hero.webp',
        alt: 'SOLUN brand film — all three collections in sequence, architectural typography overlays',
        collectionId: 'lumen',
        type: 'hero',
        aspectRatio: 'landscape',
      },
    ],
    editorialSeries: [
      {
        id: 'strata-hardware-detail',
        title: 'Strata: Hardware in Context',
        description: 'Study of hand-oxidized cast brass hardware against sedimentary formations',
        images: [
          {
            src: '/images/editorial/strata-hardware-detail.webp',
            alt: 'Macro detail of oxidized brass clasp with sedimentary texture',
            collectionId: 'strata',
            type: 'editorial',
            aspectRatio: 'square',
          },
        ],
        collectionId: 'strata',
      },
      {
        id: 'lumen-light-study',
        title: 'Lumen: Light Study',
        description: 'Refractive mesh catching and bending light at water\'s edge',
        images: [
          {
            src: '/images/editorial/lumen-light-study.webp',
            alt: 'Light caustics through translucent mesh layers',
            collectionId: 'lumen',
            type: 'editorial',
            aspectRatio: 'landscape',
          },
        ],
        collectionId: 'lumen',
      },
      {
        id: 'monolith-texture-series',
        title: 'Monolith: Texture Series',
        description: 'Volcanic mineral textures: obsidian, basalt, ash',
        images: [
          {
            src: '/images/editorial/monolith-texture-obsidian.webp',
            alt: 'Obsidian texture study',
            collectionId: 'monolith',
            type: 'editorial',
            aspectRatio: 'landscape',
          },
          {
            src: '/images/editorial/monolith-texture-basalt.webp',
            alt: 'Basalt texture study',
            collectionId: 'monolith',
            type: 'editorial',
            aspectRatio: 'landscape',
          },
          {
            src: '/images/editorial/monolith-texture-ash.webp',
            alt: 'Volcanic ash texture study',
            collectionId: 'monolith',
            type: 'editorial',
            aspectRatio: 'landscape',
          },
        ],
        collectionId: 'monolith',
      },
    ],
    environmental: [
      {
        id: 'monolith-volcanic',
        title: 'Monolith: Volcanic Environment',
        description: 'Basalt formations, obsidian landscapes, carved shadows',
        images: [
          {
            src: '/images/environment/monolith-volcanic.webp',
            alt: 'Volcanic basalt formation background',
            collectionId: 'monolith',
            type: 'editorial',
            aspectRatio: 'landscape',
          },
        ],
        collectionId: 'monolith',
        environment: 'volcanic',
      },
      {
        id: 'lumen-aquatic',
        title: 'Lumen: Aquatic Environment',
        description: 'Architectural pools, water reflections, morning light',
        images: [
          {
            src: '/images/environment/lumen-aquatic.webp',
            alt: 'Architectural pool with mirror reflections',
            collectionId: 'lumen',
            type: 'editorial',
            aspectRatio: 'landscape',
          },
        ],
        collectionId: 'lumen',
        environment: 'aquatic',
      },
      {
        id: 'strata-sedimentary',
        title: 'Strata: Sedimentary Environment',
        description: 'Sandstone pools, layered cliffs, golden hour raking light',
        images: [
          {
            src: '/images/environment/strata-sedimentary.webp',
            alt: 'Sedimentary sandstone pool with golden hour light',
            collectionId: 'strata',
            type: 'editorial',
            aspectRatio: 'landscape',
          },
        ],
        collectionId: 'strata',
        environment: 'sedimentary',
      },
    ],
  },

  videos: {
    global: [
      {
        id: 'global-hero',
        title: 'SOLUN Global Hero',
        src: '/videos/global-hero.mp4',
        poster: '/images/campaign/solun/global-hero-poster.webp',
        description: 'Brand film featuring all three collections in sequence',
        location: 'hero',
        duration: 30,
        hasAudio: true,
      },
      {
        id: 'about-brand-story',
        title: 'The SOLUN Story',
        src: '/videos/about-brand-story.mp4',
        poster: '/images/editorial/about-poster.webp',
        description: 'Documentary-style: architecture, materials, craftsmanship',
        location: 'about',
        duration: 120,
        hasAudio: true,
      },
    ],
    collections: {
      monolith: {
        hero: {
          src: '/videos/collections/monolith-hero.mp4',
          poster: '/images/campaign/solun/monolith-hero-poster.webp',
          description: 'Cinematic: model in Obsidian against volcanic basalt',
          duration: 20,
          hasAudio: false,
          specifications: {
            resolution: '4K',
            frameRate: 24,
            codec: 'H.265',
            bitrate: '25 Mbps',
          },
        },
        landing: {
          src: '/videos/collections/monolith-landing.mp4',
          poster: '/images/campaign/solun/monolith-collection-landing-poster.webp',
          description: 'Hero video for Monolith collection landing page',
          duration: 30,
          hasAudio: false,
          specifications: {
            resolution: '4K',
            frameRate: 24,
            codec: 'H.265',
            bitrate: '25 Mbps',
          },
        },
      },
      lumen: {
        hero: {
          src: '/videos/collections/lumen-hero.mp4',
          poster: '/images/campaign/solun/lumen-hero-poster.webp',
          description: 'Cinematic: model in Pearl at water\'s edge',
          duration: 20,
          hasAudio: true,
          specifications: {
            resolution: '4K',
            frameRate: 24,
            codec: 'H.265',
            bitrate: '25 Mbps',
          },
        },
        landing: {
          src: '/videos/collections/lumen-landing.mp4',
          poster: '/images/campaign/solun/lumen-collection-landing-poster.webp',
          description: 'Hero video for Lumen collection landing page',
          duration: 30,
          hasAudio: true,
          specifications: {
            resolution: '4K',
            frameRate: 24,
            codec: 'H.265',
            bitrate: '25 Mbps',
          },
        },
      },
      strata: {
        hero: {
          src: '/videos/collections/strata-hero.mp4',
          poster: '/images/campaign/solun/strata-hero-poster.webp',
          description: 'Cinematic: model in Terracotta against sedimentary pool',
          duration: 20,
          hasAudio: false,
          specifications: {
            resolution: '4K',
            frameRate: 24,
            codec: 'H.265',
            bitrate: '25 Mbps',
          },
        },
        landing: {
          src: '/videos/collections/strata-landing.mp4',
          poster: '/images/campaign/solun/strata-collection-landing-poster.webp',
          description: 'Hero video for Strata collection landing page',
          duration: 30,
          hasAudio: false,
          specifications: {
            resolution: '4K',
            frameRate: 24,
            codec: 'H.265',
            bitrate: '25 Mbps',
          },
        },
      },
    },
    products: {
      'monolith-one': {
        hero: {
          src: '/videos/products/monolith-one-hero.mp4',
          poster: '/images/products/monolith-one/obsidian-hero-poster.jpg',
          description: '360° orbital view showing continuous strap loop architecture',
          duration: 8,
          hasAudio: false,
          specifications: {
            resolution: '1080p',
            frameRate: 30,
            codec: 'H.264',
            bitrate: '15 Mbps',
          },
        },
      },
      'monolith-two': {
        hero: {
          src: '/videos/products/monolith-two-hero.mp4',
          poster: '/images/products/monolith-two/obsidian-hero-poster.jpg',
          description: '360° view showing asymmetric drape and migrating strap',
          duration: 8,
          hasAudio: false,
          specifications: {
            resolution: '1080p',
            frameRate: 30,
            codec: 'H.264',
            bitrate: '15 Mbps',
          },
        },
      },
      'monolith-three': {
        hero: {
          src: '/videos/products/monolith-three-hero.mp4',
          poster: '/images/products/monolith-three/obsidian-hero-poster.jpg',
          description: '360° view showing high-waist folded architecture',
          duration: 8,
          hasAudio: false,
          specifications: {
            resolution: '1080p',
            frameRate: 30,
            codec: 'H.264',
            bitrate: '15 Mbps',
          },
        },
      },
      'lumen-one': {
        hero: {
          src: '/videos/products/lumen-one-hero.mp4',
          poster: '/images/products/lumen-one/pearl-hero-poster.jpg',
          description: '360° view showing refractive double-layer mesh',
          duration: 8,
          hasAudio: false,
          specifications: {
            resolution: '1080p',
            frameRate: 30,
            codec: 'H.264',
            bitrate: '15 Mbps',
          },
        },
      },
      'lumen-two': {
        hero: {
          src: '/videos/products/lumen-two-hero.mp4',
          poster: '/images/products/lumen-two/pearl-hero-poster.jpg',
          description: '360° view showing continuous halter-to-bodice construction',
          duration: 8,
          hasAudio: false,
          specifications: {
            resolution: '1080p',
            frameRate: 30,
            codec: 'H.264',
            bitrate: '15 Mbps',
          },
        },
      },
      'lumen-three': {
        hero: {
          src: '/videos/products/lumen-three-hero.mp4',
          poster: '/images/products/lumen-three/pearl-hero-poster.jpg',
          description: '360° view showing high-leg refractive architecture',
          duration: 8,
          hasAudio: false,
          specifications: {
            resolution: '1080p',
            frameRate: 30,
            codec: 'H.264',
            bitrate: '15 Mbps',
          },
        },
      },
      'strata-one': {
        hero: {
          src: '/videos/products/strata-one-hero.mp4',
          poster: '/images/products/strata-one/terracotta-hero-poster.jpg',
          description: '360° view showing three-layer tonal ribbed construction',
          duration: 8,
          hasAudio: false,
          specifications: {
            resolution: '1080p',
            frameRate: 30,
            codec: 'H.264',
            bitrate: '15 Mbps',
          },
        },
      },
      'strata-two': {
        hero: {
          src: '/videos/products/strata-two-hero.mp4',
          poster: '/images/products/strata-two/terracotta-hero-poster.jpg',
          description: '360° view showing internal boning channels and brass clasp',
          duration: 8,
          hasAudio: false,
          specifications: {
            resolution: '1080p',
            frameRate: 30,
            codec: 'H.264',
            bitrate: '15 Mbps',
          },
        },
      },
      'strata-three': {
        hero: {
          src: '/videos/products/strata-three-hero.mp4',
          poster: '/images/products/strata-three/terracotta-hero-poster.jpg',
          description: '360° view showing folded waistband and shadow details',
          duration: 8,
          hasAudio: false,
          specifications: {
            resolution: '1080p',
            frameRate: 30,
            codec: 'H.264',
            bitrate: '15 Mbps',
          },
        },
      },
    },
  },
};

/**
 * Helper: Get all video paths for a specific collection
 */
export function getCollectionVideoPaths(collectionId: 'monolith' | 'lumen' | 'strata'): string[] {
  const collection = ASSET_MANIFEST.videos.collections[collectionId];
  const paths: string[] = [];

  if (collection.hero) paths.push(collection.hero.src);
  if (collection.landing) paths.push(collection.landing.src);

  return paths;
}

/**
 * Helper: Get all image paths for a specific collection
 */
export function getCollectionImagePaths(collectionId: 'monolith' | 'lumen' | 'strata'): string[] {
  const collection = ASSET_MANIFEST.collections[collectionId];
  const paths: string[] = [collection.heroImage];

  collection.editorials.forEach(e => paths.push(e.src));
  collection.iconography.forEach(i => paths.push(i));
  collection.textureOverlays.forEach(t => paths.push(t));

  const env = ASSET_MANIFEST.campaign.environmental.find(e => e.collectionId === collectionId);
  if (env) {
    env.images.forEach(i => paths.push(i.src));
  }

  const editorial = ASSET_MANIFEST.campaign.editorialSeries.find(e => e.collectionId === collectionId);
  if (editorial) {
    editorial.images.forEach(i => paths.push(i.src));
  }

  return paths;
}

/**
 * Helper: Get product gallery images for a product ID
 */
export function getProductGalleryImages(productId: string): ProductImage[] {
  const product = ASSET_MANIFEST.products[productId as keyof typeof ASSET_MANIFEST.products];
  return product?.galleryImages || [];
}

/**
 * Helper: Check if an asset path exists (for build-time verification)
 */
export function assetExists(assetPath: string): boolean {
  // This is a compile-time helper; in production, use actual file system checks
  const allPaths = [
    ...Object.values(ASSET_MANIFEST.brand).flatMap((v: Record<string, string>) => Object.values(v)),
    ...Object.values(ASSET_MANIFEST.collections).flatMap((c: CollectionAssetGroup) =>
      [c.heroImage, ...c.editorials.map(e => e.src), ...c.iconography, ...c.textureOverlays]
    ),
    ...Object.values(ASSET_MANIFEST.products).flatMap((p: ProductAssets) =>
      [...p.heroImages, ...p.galleryImages, ...p.detailImages, ...p.flatLays, ...p.modelImages]
    ),
    ...ASSET_MANIFEST.campaign.heroImages.map(i => i.src),
    ...ASSET_MANIFEST.campaign.editorialSeries.flatMap(s => s.images.map(i => i.src)),
    ...ASSET_MANIFEST.campaign.environmental.flatMap(e => e.images.map(i => i.src)),
    ...ASSET_MANIFEST.videos.global.map(v => v.src),
  ].flat();

  return allPaths.includes(assetPath);
}