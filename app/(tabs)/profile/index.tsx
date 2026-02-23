import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius } from '@/lib/colors';
import { useAuthStore } from '@/stores/authStore';

export default function ProfileScreen() {
    const router = useRouter();
    const { session, profile, signOut, isAdmin, isArtist } = useAuthStore();

    if (!session) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.gateKeep}>
                    <Ionicons name="person-circle-outline" size={64} color={Colors.accent} />
                    <Text style={styles.gateTitle}>Zaloguj się do ArtBay</Text>
                    <Text style={styles.gateSubtitle}>
                        Kolekcjonuj, śledź artystów i zapisuj ulubione dzieła.
                    </Text>
                    <TouchableOpacity style={styles.ctaButton} onPress={() => router.push('/(auth)/login')}>
                        <Text style={styles.ctaButtonText}>Zaloguj się</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push('/(auth)/register')}>
                        <Text style={styles.secondaryButtonText}>Utwórz konto</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView>
                {/* Header */}
                <View style={styles.profileHeader}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>
                            {profile?.name?.charAt(0).toUpperCase() ?? '?'}
                        </Text>
                    </View>
                    <Text style={styles.name}>{profile?.name}</Text>
                    <Text style={styles.roleLabel}>{getRoleLabel(profile?.role)}</Text>
                </View>

                {/* Menu */}
                <View style={styles.menu}>
                    {isArtist && (
                        <MenuItem
                            icon="easel-outline"
                            label="Panel artysty"
                            onPress={() => router.push('/artist/dashboard')}
                        />
                    )}
                    {isAdmin && (
                        <MenuItem
                            icon="shield-checkmark-outline"
                            label="Panel administratora"
                            onPress={() => router.push('/admin')}
                            accent
                        />
                    )}
                    <MenuItem icon="heart-outline" label="Polubione dzieła" onPress={() => { }} />
                    <MenuItem icon="settings-outline" label="Ustawienia" onPress={() => { }} />
                    <MenuItem icon="log-out-outline" label="Wyloguj się" onPress={signOut} destructive />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

function MenuItem({ icon, label, onPress, accent, destructive }: {
    icon: string; label: string; onPress: () => void; accent?: boolean; destructive?: boolean;
}) {
    return (
        <TouchableOpacity style={styles.menuItem} onPress={onPress}>
            <Ionicons
                name={icon as any}
                size={22}
                color={destructive ? Colors.error : accent ? Colors.accent : Colors.text}
            />
            <Text style={[styles.menuLabel, destructive && { color: Colors.error }, accent && { color: Colors.accent }]}>
                {label}
            </Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.mutedText} />
        </TouchableOpacity>
    );
}

function getRoleLabel(role?: string) {
    const map: Record<string, string> = {
        collector: 'Kolekcjoner',
        artist: 'Artysta',
        admin: 'Administrator',
    };
    return map[role ?? ''] ?? 'Kolekcjoner';
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    profileHeader: { alignItems: 'center', paddingVertical: Spacing.xxl },
    avatar: {
        width: 80, height: 80, borderRadius: 40,
        backgroundColor: Colors.surfaceElevated,
        borderWidth: 2, borderColor: Colors.accent,
        alignItems: 'center', justifyContent: 'center',
    },
    avatarText: { fontFamily: Typography.serif, fontSize: Typography.xxxl, color: Colors.accent },
    name: { fontFamily: Typography.serifBold, fontSize: Typography.xl, color: Colors.text, marginTop: Spacing.md },
    roleLabel: {
        fontFamily: Typography.sans, fontSize: Typography.xs, color: Colors.accent,
        letterSpacing: 1.5, textTransform: 'uppercase', marginTop: Spacing.xxs,
    },
    menu: { paddingHorizontal: Spacing.md, gap: 2 },
    menuItem: {
        flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
        backgroundColor: Colors.surface, paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.md, borderRadius: Radius.md,
        marginBottom: 2,
    },
    menuLabel: { flex: 1, fontFamily: Typography.sansMedium, fontSize: Typography.base, color: Colors.text },
    // Gatekeeper
    gateKeep: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xl },
    gateTitle: { fontFamily: Typography.serif, fontSize: Typography.xxl, color: Colors.text, textAlign: 'center', marginTop: Spacing.lg },
    gateSubtitle: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.subtleText, textAlign: 'center', marginTop: Spacing.sm, lineHeight: 22 },
    ctaButton: { backgroundColor: Colors.accent, borderRadius: Radius.md, paddingVertical: 14, paddingHorizontal: Spacing.xl, marginTop: Spacing.lg, minWidth: 200, alignItems: 'center' },
    ctaButtonText: { fontFamily: Typography.sansBold, fontSize: Typography.base, color: Colors.background },
    secondaryButton: { marginTop: Spacing.sm, paddingVertical: 12 },
    secondaryButtonText: { fontFamily: Typography.sansMedium, fontSize: Typography.sm, color: Colors.subtleText },
});
