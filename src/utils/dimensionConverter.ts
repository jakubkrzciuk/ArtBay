/**
 * Przelicznik wymiarów: cm → cale (zaokrąglone do pełnych wartości)
 *
 * Format wyjściowy: "77 x 120 cm (~30 x 47 in)"
 * Cale zawsze zaokrąglane Math.round (reguła ArtBay)
 */

export function convertCmToIn(cm: number): number {
    return Math.round(cm / 2.54);
}

/**
 * Formatuje wymiary do standardowego formatu ArtBay.
 * Zawsze cm pierwsze, następnie cale w nawiasie.
 */
export function formatDimensions(widthCm: number, heightCm: number): string {
    const widthIn = convertCmToIn(widthCm);
    const heightIn = convertCmToIn(heightCm);
    return `${widthCm} x ${heightCm} cm (~${widthIn} x ${heightIn} in)`;
}

/**
 * Klasyfikuje rozmiar na podstawie cm (dla filtra w feedzie).
 * small:  max 40cm w obu wymiarach
 * medium: 40–100cm
 * large:  100cm+
 */
export type SizeCategory = 'small' | 'medium' | 'large';

export function classifySize(widthCm: number, heightCm: number): SizeCategory {
    const maxDim = Math.max(widthCm, heightCm);
    if (maxDim <= 40) return 'small';
    if (maxDim <= 100) return 'medium';
    return 'large';
}
