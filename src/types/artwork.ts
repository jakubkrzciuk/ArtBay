import type { Profile } from './user';

// ─── Art Categories ───────────────────────────────────────────────────────────

export type ArtCategory =
    | 'tapestry'    // Gobelin / Tkactwo
    | 'painting'    // Malarstwo
    | 'ceramics'    // Ceramika
    | 'sculpture'   // Rzeźba
    | 'printmaking' // Grafika
    | 'textile'     // Tekstylia
    | 'jewelry'     // Biżuteria
    | 'photography' // Fotografia;

// ─── Hanging / Framing ───────────────────────────────────────────────────────

export type FrameType =
    | 'bamboo_rod'         // Bambusowy drążek
    | 'pine_natural'       // Rama Sosna - Naturalna
    | 'pine_walnut_stain'  // Rama Sosna - Bejcowana na Orzech
    | 'oak_natural'        // Rama Dąb Naturalny
    | 'none';              // Bez oprawy

// ─── Materials ────────────────────────────────────────────────────────────────

export type Material = 'wool' | 'acrylic' | 'cotton' | 'linen' | 'silk' | 'mixed';

// ─── Main Artwork type ────────────────────────────────────────────────────────

export type ArtworkStatus = 'draft' | 'published' | 'archived';

export interface Artwork {
    id: string;
    artist_id: string;
    artist?: Pick<Profile, 'id' | 'name' | 'avatar_url'>;

    // Titles (both languages required)
    title_pl: string;
    title_en: string;

    // Dimensions – stored in cm, inches calculated on the fly
    width_cm: number;
    height_cm: number;

    // Classification
    category: ArtCategory;
    frame_type: FrameType;
    materials: Material[];

    // Media
    main_photo_url: string;           // Real photo only – no AI
    photos: ArtworkPhoto[];

    // Commerce
    price_pln: number;
    external_shop_url: string;        // Etsy / Shopify product URL

    // Discovery
    dominant_colors: string[];        // hex codes extracted from main_photo

    // Meta
    status: ArtworkStatus;
    created_at: string;
    updated_at: string;
}

export interface ArtworkPhoto {
    url: string;
    is_ai_visualization: boolean;     // triggers "Wizualizacja cyfrowa" watermark
    order: number;
}

// ─── Creator Trail ────────────────────────────────────────────────────────────

export type CreatorTrailMediaType = 'photo' | 'video';

export interface CreatorTrailItem {
    id: string;
    artwork_id: string;
    media_url: string;
    media_type: CreatorTrailMediaType;
    caption: string | null;
    order: number;
    created_at: string;
}

// ─── Feed & Filtering ─────────────────────────────────────────────────────────

export type SizeFilter = 'small' | 'medium' | 'large';
//  small:  max 40cm in either dimension
//  medium: 40–100cm
//  large:  100cm+

export interface FeedFilters {
    category?: ArtCategory;
    size?: SizeFilter;
    dominant_color?: string;          // hex
    frame_type?: FrameType;
}
