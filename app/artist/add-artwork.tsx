import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius } from '@/lib/colors';
import { useAuthStore } from '@/stores/authStore';

/**
 * Add Artwork – formularz blokowy artysty.
 * Artysta wypełnia tylko pola wyboru i krótkie inputy.
 * System generuje czysty tytuł i kartę produktu automatycznie.
 *
 * TODO: Implementacja pełnego formularza blokowego z TitleEngine.
 */
export default function AddArtworkScreen() {
    const router = useRouter();
    const { isArtist } = useAuthStore();

    if (!isArtist) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.center}>
                    <Ionicons name="lock-closed" size={48} color={Colors.error} />
                    <Text style={styles.errorText}>Brak dostępu</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="close" size={26} color={Colors.text} />
                </TouchableOpacity>
                <Text style={styles.title}>Nowe dzieło</Text>
                <TouchableOpacity>
                    <Text style={styles.saveBtn}>Zapisz</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Step indicators */}
                <View style={styles.steps}>
                    {['Zdjęcia', 'Opis', 'Wymiary', 'Ekspozycja', 'Sklep'].map((step, i) => (
                        <View key={step} style={[styles.step, i === 0 && styles.stepActive]}>
                            <Text style={[styles.stepText, i === 0 && styles.stepTextActive]}>{step}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.placeholder}>
                    <Ionicons name="construct-outline" size={40} color={Colors.mutedText} />
                    <Text style={styles.placeholderTitle}>Formularz blokowy</Text>
                    <Text style={styles.placeholderText}>
                        Pełna implementacja formularza dodawania dzieła jest w trakcie budowania.
                        Każdy krok będzie prowadził artystę przez kolejne bloki danych.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm,
        borderBottomWidth: 0.5, borderBottomColor: Colors.border,
    },
    title: { fontFamily: Typography.serif, fontSize: Typography.lg, color: Colors.text },
    saveBtn: { fontFamily: Typography.sansMedium, fontSize: Typography.sm, color: Colors.accent },
    content: { padding: Spacing.md, gap: Spacing.lg },
    steps: { flexDirection: 'row', gap: Spacing.xs, flexWrap: 'wrap' },
    step: {
        paddingHorizontal: Spacing.sm, paddingVertical: 6,
        borderRadius: Radius.full, backgroundColor: Colors.surface,
        borderWidth: 1, borderColor: Colors.border,
    },
    stepActive: { backgroundColor: Colors.accent, borderColor: Colors.accent },
    stepText: { fontFamily: Typography.sans, fontSize: Typography.xs, color: Colors.mutedText },
    stepTextActive: { color: Colors.background, fontFamily: Typography.sansMedium },
    placeholder: { alignItems: 'center', gap: Spacing.sm, marginTop: 60 },
    placeholderTitle: { fontFamily: Typography.serif, fontSize: Typography.xl, color: Colors.text },
    placeholderText: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.subtleText, textAlign: 'center', lineHeight: 21 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    errorText: { fontFamily: Typography.serif, fontSize: Typography.xl, color: Colors.error, marginTop: Spacing.md },
});
