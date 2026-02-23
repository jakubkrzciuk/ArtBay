import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ImageBackground, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius } from '@/lib/colors';
import { useAuthStore } from '@/stores/authStore';
import { formatDimensions } from '@/utils/dimensionConverter';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PHOTO_HEIGHT = SCREEN_WIDTH * (5 / 4); // 4:5 ratio

// ── Static content (locked to edit) ─────────────────────────────────────────

const CARE_NOTE =
    'W przypadku drobnych zabrudzeń wystarczy przetrzeć dzieło delikatnie czystą, lekko wilgotną ściereczką. Nie używać detergentów.';

const SHIPPING_NOTE =
    'Darmowa wysyłka do Polski (1–2 dni robocze) i na cały świat za pośrednictwem FedEx (4–7 dni roboczych).';

/**
 * Karta Dzieła – główny ekran produktu.
 * Na razie renderuje placeholder; dane będą ładowane z Supabase przez useArtwork hook.
 */
export default function ArtworkDetailScreen() {
    const { artworkId } = useLocalSearchParams<{ artworkId: string }>();
    const router = useRouter();
    const { session, isCollector } = useAuthStore();

    // TODO: const { artwork, trail, isLoading } = useArtwork(artworkId);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Back button */}
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={24} color={Colors.text} />
            </TouchableOpacity>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Hero photo */}
                <View style={styles.heroPlaceholder}>
                    <Ionicons name="image-outline" size={64} color={Colors.mutedText} />
                    <Text style={styles.heroPlaceholderText}>Ładowanie zdjęcia…</Text>
                </View>

                <View style={styles.content}>
                    {/* Title block */}
                    <View style={styles.titleBlock}>
                        <Text style={styles.title}>Tytuł dzieła</Text>
                        <Text style={styles.artist}>Autorka · Artysta</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.price}>—,— PLN</Text>
                        <TouchableOpacity style={styles.likeBtn}>
                            <Ionicons name="heart-outline" size={22} color={Colors.accent} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.bookmarkBtn}>
                            <Ionicons name="bookmark-outline" size={22} color={Colors.accent} />
                        </TouchableOpacity>
                    </View>

                    {/* Dimensions */}
                    <View style={styles.section}>
                        <Text style={styles.sectionLabel}>Wymiary</Text>
                        <Text style={styles.sectionValue}>{formatDimensions(77, 120)}</Text>
                    </View>

                    {/* Care module (locked) */}
                    <View style={[styles.section, styles.lockedBox]}>
                        <View style={styles.lockedHeader}>
                            <Ionicons name="lock-closed-outline" size={13} color={Colors.mutedText} />
                            <Text style={styles.sectionLabel}>Pielęgnacja</Text>
                        </View>
                        <Text style={styles.sectionValue}>{CARE_NOTE}</Text>
                    </View>

                    {/* Shipping module (locked) */}
                    <View style={[styles.section, styles.lockedBox]}>
                        <View style={styles.lockedHeader}>
                            <Ionicons name="lock-closed-outline" size={13} color={Colors.mutedText} />
                            <Text style={styles.sectionLabel}>Dostawa</Text>
                        </View>
                        <Text style={styles.sectionValue}>{SHIPPING_NOTE}</Text>
                    </View>

                    {/* Creator Trail – gated */}
                    <View style={styles.section}>
                        <Text style={styles.sectionLabel}>Ślad Twórcy</Text>
                        {isCollector ? (
                            <Text style={styles.sectionValue}>
                                Wideo i zdjęcia z procesu powstawania tego dzieła będą dostępne tutaj.
                            </Text>
                        ) : (
                            <View style={styles.trailGate}>
                                <Ionicons name="eye-off-outline" size={28} color={Colors.accent} />
                                <Text style={styles.trailGateText}>
                                    Zaloguj się jako Kolekcjoner, aby zobaczyć proces powstawania tego dzieła.
                                </Text>
                                <TouchableOpacity
                                    style={styles.trailGateBtn}
                                    onPress={() => router.push('/(auth)/login')}
                                >
                                    <Text style={styles.trailGateBtnText}>Zaloguj się</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>

                {/* Spacer for CTA button */}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* CTA: Buy (locked for guests) */}
            <View style={styles.ctaBar}>
                {session ? (
                    <TouchableOpacity style={styles.buyButton}>
                        <Ionicons name="bag-outline" size={20} color={Colors.background} />
                        <Text style={styles.buyButtonText}>Kup w sklepie twórcy</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.lockedCTA}>
                        <Ionicons name="lock-closed-outline" size={16} color={Colors.mutedText} />
                        <Text style={styles.lockedCTAText}>
                            Zaloguj się, aby przejść do zakupu
                        </Text>
                        <TouchableOpacity
                            style={styles.loginCTABtn}
                            onPress={() => router.push('/(auth)/login')}
                        >
                            <Text style={styles.loginCTABtnText}>Zaloguj</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    backButton: {
        position: 'absolute', top: 50, left: Spacing.md,
        zIndex: 10, backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: Radius.full, padding: 8,
    },
    heroPlaceholder: {
        width: SCREEN_WIDTH, height: PHOTO_HEIGHT,
        backgroundColor: Colors.surface,
        alignItems: 'center', justifyContent: 'center', gap: Spacing.sm,
    },
    heroPlaceholderText: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.mutedText },
    content: { padding: Spacing.md, gap: Spacing.md },
    titleBlock: { gap: 4 },
    title: { fontFamily: Typography.serif, fontSize: Typography.xxl, color: Colors.text },
    artist: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.subtleText },
    row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
    price: { flex: 1, fontFamily: Typography.serifBold, fontSize: Typography.xl, color: Colors.accent },
    likeBtn: { padding: Spacing.xs },
    bookmarkBtn: { padding: Spacing.xs },
    section: { gap: 6 },
    sectionLabel: {
        fontFamily: Typography.sansMedium, fontSize: Typography.xs,
        color: Colors.mutedText, textTransform: 'uppercase', letterSpacing: 1.5,
    },
    sectionValue: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.text, lineHeight: 21 },
    lockedBox: {
        backgroundColor: Colors.surface, borderRadius: Radius.md,
        padding: Spacing.md, borderWidth: 1, borderColor: Colors.border,
    },
    lockedHeader: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    trailGate: {
        backgroundColor: Colors.surface, borderRadius: Radius.md,
        padding: Spacing.lg, alignItems: 'center', gap: Spacing.sm,
        borderWidth: 1, borderColor: Colors.borderActive,
    },
    trailGateText: {
        fontFamily: Typography.sans, fontSize: Typography.sm,
        color: Colors.subtleText, textAlign: 'center', lineHeight: 20,
    },
    trailGateBtn: {
        backgroundColor: Colors.accent, borderRadius: Radius.full,
        paddingHorizontal: Spacing.lg, paddingVertical: 10, marginTop: 4,
    },
    trailGateBtnText: { fontFamily: Typography.sansBold, fontSize: Typography.sm, color: Colors.background },
    // CTA bar
    ctaBar: {
        position: 'absolute', bottom: 0, left: 0, right: 0,
        backgroundColor: Colors.surface,
        borderTopWidth: 0.5, borderTopColor: Colors.border,
        padding: Spacing.md, paddingBottom: 30,
    },
    buyButton: {
        backgroundColor: Colors.accent, borderRadius: Radius.md,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        paddingVertical: 16, gap: Spacing.sm,
    },
    buyButtonText: { fontFamily: Typography.sansBold, fontSize: Typography.base, color: Colors.background },
    lockedCTA: {
        flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
        backgroundColor: Colors.surfaceElevated, borderRadius: Radius.md, padding: Spacing.md,
    },
    lockedCTAText: { flex: 1, fontFamily: Typography.sans, fontSize: Typography.xs, color: Colors.mutedText },
    loginCTABtn: {
        backgroundColor: Colors.accent, borderRadius: Radius.sm,
        paddingHorizontal: Spacing.md, paddingVertical: 8,
    },
    loginCTABtnText: { fontFamily: Typography.sansBold, fontSize: Typography.xs, color: Colors.background },
});
