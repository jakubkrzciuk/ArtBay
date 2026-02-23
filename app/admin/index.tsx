import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius } from '@/lib/colors';
import { useAuthStore } from '@/stores/authStore';

/**
 * Admin Dashboard – panel weryfikacji artystów.
 * Dostępny tylko dla roli 'admin'.
 */
export default function AdminDashboard() {
    const router = useRouter();
    const { isAdmin } = useAuthStore();

    if (!isAdmin) {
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
                <Text style={styles.title}>Panel Admina</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Stats row */}
                <View style={styles.statsRow}>
                    <StatCard label="Oczekujące" value="—" color={Colors.pending} />
                    <StatCard label="Zatwierdzone" value="—" color={Colors.success} />
                    <StatCard label="Odrzucone" value="—" color={Colors.error} />
                </View>

                <Text style={styles.sectionTitle}>Nowe zgłoszenia artystów</Text>

                <View style={styles.emptyState}>
                    <Ionicons name="checkmark-circle-outline" size={40} color={Colors.success} />
                    <Text style={styles.emptyText}>Brak nowych zgłoszeń do weryfikacji</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

function StatCard({ label, value, color }: { label: string; value: string; color: string }) {
    return (
        <View style={[styles.statCard, { borderTopColor: color }]}>
            <Text style={[styles.statValue, { color }]}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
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
    statsRow: { flexDirection: 'row', gap: Spacing.sm },
    statCard: {
        flex: 1, backgroundColor: Colors.surface, borderRadius: Radius.md,
        padding: Spacing.md, alignItems: 'center', borderTopWidth: 3,
    },
    statValue: { fontFamily: Typography.serifBold, fontSize: Typography.xxl },
    statLabel: { fontFamily: Typography.sans, fontSize: Typography.xs, color: Colors.subtleText, marginTop: 4, textTransform: 'uppercase', letterSpacing: 1 },
    sectionTitle: { fontFamily: Typography.serifBold, fontSize: Typography.lg, color: Colors.text },
    emptyState: { alignItems: 'center', padding: Spacing.xxl, gap: Spacing.sm },
    emptyText: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.subtleText, textAlign: 'center' },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    errorText: { fontFamily: Typography.serif, fontSize: Typography.xl, color: Colors.error, marginTop: Spacing.md },
});
