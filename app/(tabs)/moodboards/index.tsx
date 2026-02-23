import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius } from '@/lib/colors';
import { useAuthStore } from '@/stores/authStore';

/**
 * Moodboards – Tablice Inspiracji.
 * Dostępne tylko dla zalogowanych użytkowników.
 */
export default function MoodboardsScreen() {
    const router = useRouter();
    const { session } = useAuthStore();

    // Guard: niezalogowani widzą CTA do logowania
    if (!session) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.gateKeep}>
                    <Ionicons name="bookmark-outline" size={48} color={Colors.accent} />
                    <Text style={styles.gateTitle}>Twoje tablice inspiracji</Text>
                    <Text style={styles.gateSubtitle}>
                        Zaloguj się, aby zapisywać ulubione dzieła na tablicach i wracać do nich kiedy chcesz.
                    </Text>
                    <TouchableOpacity
                        style={styles.ctaButton}
                        onPress={() => router.push('/(auth)/login')}
                    >
                        <Text style={styles.ctaButtonText}>Zaloguj się</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Tablice</Text>
                <TouchableOpacity style={styles.addButton}>
                    <Ionicons name="add" size={24} color={Colors.accent} />
                </TouchableOpacity>
            </View>
            <FlatList
                data={[]}
                keyExtractor={(item: any) => item.id}
                renderItem={() => null}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>Nie masz jeszcze żadnych tablic.</Text>
                        <Text style={styles.emptySubText}>
                            Kliknij „+" aby stworzyć pierwszą tablicę inspiracji.
                        </Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderBottomWidth: 0.5,
        borderBottomColor: Colors.border,
    },
    title: { fontFamily: Typography.serif, fontSize: Typography.xl, color: Colors.text },
    addButton: { padding: Spacing.xs },
    empty: { padding: Spacing.xl, alignItems: 'center', marginTop: 60 },
    emptyText: { fontFamily: Typography.sansMedium, fontSize: Typography.base, color: Colors.text, textAlign: 'center' },
    emptySubText: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.subtleText, textAlign: 'center', marginTop: Spacing.xs, lineHeight: 20 },
    // Gatekeep styles
    gateKeep: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xl },
    gateTitle: { fontFamily: Typography.serif, fontSize: Typography.xxl, color: Colors.text, textAlign: 'center', marginTop: Spacing.lg },
    gateSubtitle: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.subtleText, textAlign: 'center', marginTop: Spacing.sm, lineHeight: 22 },
    ctaButton: { backgroundColor: Colors.accent, borderRadius: Radius.md, paddingVertical: 14, paddingHorizontal: Spacing.xl, marginTop: Spacing.lg },
    ctaButtonText: { fontFamily: Typography.sansBold, fontSize: Typography.base, color: Colors.background },
});
