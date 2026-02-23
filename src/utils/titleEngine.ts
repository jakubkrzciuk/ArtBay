/**
 * Silnik tytułu – generuje czysty tytuł dzieła według reguł ArtBay.
 *
 * Reguły:
 * 1. Brak znaków specjalnych i cudzysłowów
 * 2. Limit 140 znaków (target 135-140, sync z Etsy)
 * 3. Artystyczna nazwa dzieła ZAWSZE na końcu
 * 4. Brak podwójnych spacji
 */

interface TitleFields {
    category: string;       // np. "Gobelin"
    technique?: string;     // np. "tkany ręcznie na krośnie"
    size?: string;          // np. "77x120 cm"
    materials?: string;     // np. "wełna, akryl"
    artworkName: string;    // właściwa nazwa dzieła – na końcu
}

export function generateTitle(fields: TitleFields): string {
    const parts: string[] = [];

    if (fields.category) parts.push(fields.category);
    if (fields.technique) parts.push(fields.technique);
    if (fields.materials) parts.push(fields.materials);
    if (fields.size) parts.push(fields.size);

    // Artwork name always last
    parts.push(fields.artworkName);

    let title = parts.join(' ');

    // Clean up: remove special chars, quotes, double spaces
    title = title
        .replace(/["""''„]/g, '')
        .replace(/[^a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻa-zA-Z0-9\s\-,().×x]/g, '')
        .replace(/\s+/g, ' ')
        .trim();

    // Enforce 140 char limit – trim from middle (keep artwork name at end)
    if (title.length > 140) {
        const namePart = ` ${fields.artworkName}`;
        const maxPrefix = 140 - namePart.length;
        const prefix = title.substring(0, maxPrefix).trimEnd();
        title = prefix + namePart;
    }

    return title;
}

/**
 * Counts characters and returns feedback for UI preview.
 */
export function getTitleMeta(title: string): {
    length: number;
    isIdeal: boolean;
    isValid: boolean;
} {
    return {
        length: title.length,
        isIdeal: title.length >= 135 && title.length <= 140,
        isValid: title.length <= 140,
    };
}
