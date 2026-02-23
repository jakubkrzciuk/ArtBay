/**
 * System Design Tokens – ArtBay
 * Ciemny motyw: głęboka czerń, złote akcenty, kamienne neutrale.
 */
export const Colors = {
    // Backgrounds
    background: '#0a0a0a',
    surface: '#141414',
    surfaceElevated: '#1e1e1e',
    overlay: 'rgba(0,0,0,0.6)',

    // Text
    text: '#f5f0eb',
    mutedText: '#6b6560',
    subtleText: '#9a9490',

    // Accent – złoto
    accent: '#c9a96e',
    accentLight: '#e8d5ad',
    accentDark: '#8b6914',

    // Status
    success: '#4caf78',
    error: '#e05555',
    warning: '#e0a040',
    pending: '#6b9ed2',

    // UI
    border: 'rgba(255,255,255,0.08)',
    borderActive: 'rgba(201,169,110,0.4)',
    inputBg: '#1a1a1a',

    // Gradients (used in StyleSheet with LinearGradient)
    gradientFeedTop: 'rgba(0,0,0,0)',
    gradientFeedBottom: 'rgba(0,0,0,0.75)',
} as const;

export const Typography = {
    // Font families (loaded via expo-font)
    serif: 'Playfair-Regular',
    serifBold: 'Playfair-Bold',
    sans: 'Inter-Regular',
    sansMedium: 'Inter-Medium',
    sansBold: 'Inter-Bold',

    // Font sizes
    xs: 11,
    sm: 13,
    base: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    display: 42,
} as const;

export const Spacing = {
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
} as const;

export const Radius = {
    sm: 6,
    md: 12,
    lg: 20,
    full: 999,
} as const;
