import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/stores/authStore';

/**
 * Root Layout – nasłuchuje na zmiany sesji Supabase i aktualizuje store.
 */
export default function RootLayout() {
    const { setSession, fetchProfile } = useAuthStore();
    const router = useRouter();
    const segments = useSegments();

    // ── Auth listener ────────────────────────────────────────────────────────
    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            if (session?.user) fetchProfile(session.user.id);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            if (session?.user) fetchProfile(session.user.id);
        });

        return () => subscription.unsubscribe();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ── Route guard ──────────────────────────────────────────────────────────
    useEffect(() => {
        const { session, profile } = useAuthStore.getState();
        const role = profile?.role ?? 'guest';

        const inAdminGroup = segments[0] === 'admin';
        const inArtistGroup = segments[0] === 'artist';

        if (inAdminGroup && role !== 'admin') {
            router.replace('/(tabs)/feed');
        }
        if (inArtistGroup && !['artist', 'admin'].includes(role)) {
            router.replace('/(tabs)/feed');
        }
    }, [segments]);

    return (
        <>
            <StatusBar style="light" />
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(auth)" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="artist" />
                <Stack.Screen name="admin" />
            </Stack>
        </>
    );
}
