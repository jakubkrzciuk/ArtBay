import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius } from '@/lib/colors';
import { useAuthStore } from '@/stores/authStore';

/**
 * Artist Dashboard – panel artysty.
 * Dostępny tylko dla ról 'artist' i 'admin'.
 */
export default function ArtistDashboard() {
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
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>
                <Text style={styles.title}>Panel Artysty</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Quick actions */}
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => router.push('/artist/add-artwork' as any)}
                >
                    <Ionicons name="add-circle" size={24} color={Colors.background} />
                    <Text style={styles.addButtonText}>Dodaj nowe dzieło</Text>
                </TouchableOpacity>

                <Text style={styles.sectionTitle}>Twoje dzieła</Text>

                <View style={styles.emptyState}>
                    <Ionicons name="easel-outline" size={40} color={Colors.mutedText} />
                    <Text style={styles.emptyText}>Nie masz jeszcze żadnych dzieł.</Text>
                    <Text style={styles.emptySubText}>
                        Kliknij „Dodaj nowe dzieło" aby opublikować swój pierwszy obiekt.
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
    content: { padding: Spacing.md, gap: Spacing.md },
    addButton: {
        backgroundColor: Colors.accent, borderRadius: Radius.md,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        paddingVertical: Spacing.md, gap: Spacing.sm,
    },
    addButtonText: { fontFamily: Typography.sansBold, fontSize: Typography.base, color: Colors.background },
    sectionTitle: { fontFamily: Typography.serifBold, fontSize: Typography.lg, color: Colors.text },
    emptyState: { alignItems: 'center', padding: Spacing.xl, gap: Spacing.sm },
    emptyText: { fontFamily: Typography.sansMedium, fontSize: Typography.base, color: Colors.text, textAlign: 'center' },
    emptySubText: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.subtleText, textAlign: 'center', lineHeight: 20 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    errorText: { fontFamily: Typography.serif, fontSize: Typography.xl, color: Colors.error, marginTop: Spacing.md },
});
