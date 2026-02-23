import { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet,
    ScrollView, ActivityIndicator, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Colors, Typography, Spacing, Radius } from '@/lib/colors';
import { useAuthStore } from '@/stores/authStore';
import type { ArtCategory } from '@/types/artwork';

const CATEGORIES: { value: ArtCategory; label: string }[] = [
    { value: 'tapestry', label: '🧶 Gobelin / Tkactwo' },
    { value: 'painting', label: '🖼 Malarstwo' },
    { value: 'ceramics', label: '🏺 Ceramika' },
    { value: 'sculpture', label: '🗿 Rzeźba' },
    { value: 'printmaking', label: '🖨 Grafika' },
    { value: 'textile', label: '🪡 Tekstylia' },
    { value: 'jewelry', label: '💍 Biżuteria' },
    { value: 'photography', label: '📷 Fotografia' },
];

export default function ArtistApplyScreen() {
    const router = useRouter();
    const { user } = useAuthStore();
    const [portfolioUrl, setPortfolioUrl] = useState('');
    const [proofUrl, setProofUrl] = useState('');
    const [category, setCategory] = useState<ArtCategory | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!portfolioUrl || !proofUrl || !category) {
            Alert.alert('Uzupełnij formularz', 'Wszystkie pola są wymagane.');
            return;
        }
        if (!user) {
            router.replace('/(auth)/login');
            return;
        }
        setLoading(true);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await (supabase.from('artist_applications') as any).insert({
            user_id: user.id,
            portfolio_url: portfolioUrl,
            proof_of_work_url: proofUrl,
            category,
        });
        setLoading(false);
        if (error) {
            Alert.alert('Błąd', error.message);
        } else {
            Alert.alert(
                'Zgłoszenie przyjęte ✓',
                'Twoje zgłoszenie zostało wysłane do weryfikacji. Poinformujemy Cię o decyzji.',
                [{ text: 'OK', onPress: () => router.replace('/(tabs)/feed') }]
            );
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <Text style={styles.backText}>← Wróć</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
                <Text style={styles.title}>Zgłoś się jako artysta</Text>
                <Text style={styles.subtitle}>
                    Każde konto artysty jest ręcznie weryfikowane przez nasz zespół. Proces trwa do 72h.
                </Text>

                {/* Portfolio URL */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Link do portfolio / sklepu</Text>
                    <Text style={styles.hint}>Etsy, Shopify, własna strona lub Instagram</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="https://your-shop.etsy.com"
                        placeholderTextColor={Colors.mutedText}
                        value={portfolioUrl}
                        onChangeText={setPortfolioUrl}
                        autoCapitalize="none"
                        keyboardType="url"
                    />
                </View>

                {/* Proof of Work URL */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Dowód pracy (Proof of Work)</Text>
                    <Text style={styles.hint}>
                        Link do zdjęcia lub krótkiego wideo pokazującego Ciebie przy pracy.
                        Możesz użyć Google Drive, Dropbox lub YouTube (unlisted).
                    </Text>
                    <TextInput
                        style={styles.input}
                        placeholder="https://drive.google.com/..."
                        placeholderTextColor={Colors.mutedText}
                        value={proofUrl}
                        onChangeText={setProofUrl}
                        autoCapitalize="none"
                        keyboardType="url"
                    />
                </View>

                {/* Category selector */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Główna kategoria</Text>
                    <View style={styles.categoryGrid}>
                        {CATEGORIES.map((cat) => (
                            <TouchableOpacity
                                key={cat.value}
                                style={[
                                    styles.categoryPill,
                                    category === cat.value && styles.categoryPillActive,
                                ]}
                                onPress={() => setCategory(cat.value)}
                            >
                                <Text style={[
                                    styles.categoryPillText,
                                    category === cat.value && styles.categoryPillTextActive,
                                ]}>
                                    {cat.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Info box */}
                <View style={styles.infoBox}>
                    <Text style={styles.infoText}>
                        ℹ️ Po zatwierdzeniu zgłoszenia Twoja rola zmieni się na Artysta i uzyskasz dostęp
                        do panelu dodawania dzieł.
                    </Text>
                </View>

                <TouchableOpacity
                    style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
                    onPress={handleSubmit}
                    disabled={loading}
                >
                    {loading
                        ? <ActivityIndicator color={Colors.background} />
                        : <Text style={styles.submitBtnText}>Wyślij zgłoszenie</Text>
                    }
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: { paddingHorizontal: Spacing.md, paddingTop: Spacing.sm },
    backBtn: { paddingVertical: Spacing.xs },
    backText: { fontFamily: Typography.sansMedium, fontSize: Typography.sm, color: Colors.accent },
    scroll: { padding: Spacing.md, paddingBottom: 60, gap: Spacing.lg },
    title: { fontFamily: Typography.serif, fontSize: Typography.xxl, color: Colors.text },
    subtitle: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.subtleText, lineHeight: 20 },
    fieldGroup: { gap: Spacing.xs },
    label: { fontFamily: Typography.sansMedium, fontSize: Typography.sm, color: Colors.text, letterSpacing: 0.5 },
    hint: { fontFamily: Typography.sans, fontSize: Typography.xs, color: Colors.subtleText, lineHeight: 18 },
    input: {
        backgroundColor: Colors.inputBg, borderWidth: 1, borderColor: Colors.border,
        borderRadius: Radius.md, paddingHorizontal: Spacing.md, paddingVertical: 14,
        color: Colors.text, fontFamily: Typography.sans, fontSize: Typography.sm,
    },
    categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
    categoryPill: {
        borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.full,
        paddingHorizontal: Spacing.sm, paddingVertical: 8,
    },
    categoryPillActive: { backgroundColor: Colors.accent, borderColor: Colors.accent },
    categoryPillText: { fontFamily: Typography.sans, fontSize: Typography.xs, color: Colors.subtleText },
    categoryPillTextActive: { color: Colors.background, fontFamily: Typography.sansMedium },
    infoBox: {
        backgroundColor: Colors.surfaceElevated, borderRadius: Radius.md,
        padding: Spacing.md, borderLeftWidth: 3, borderLeftColor: Colors.accent,
    },
    infoText: { fontFamily: Typography.sans, fontSize: Typography.xs, color: Colors.subtleText, lineHeight: 18 },
    submitBtn: {
        backgroundColor: Colors.accent, borderRadius: Radius.md,
        paddingVertical: 16, alignItems: 'center',
    },
    submitBtnDisabled: { opacity: 0.6 },
    submitBtnText: { fontFamily: Typography.sansBold, fontSize: Typography.base, color: Colors.background },
});
