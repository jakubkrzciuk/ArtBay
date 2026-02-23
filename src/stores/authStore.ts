import { create } from 'zustand';
import type { Session, User } from '@supabase/supabase-js';
import type { Profile, UserRole } from '../types/user';
import { supabase } from '../lib/supabase';

interface AuthState {
    session: Session | null;
    user: User | null;
    profile: Profile | null;
    isLoading: boolean;

    // Derived helpers
    role: UserRole;
    isGuest: boolean;
    isCollector: boolean;
    isArtist: boolean;
    isAdmin: boolean;

    // Actions
    setSession: (session: Session | null) => void;
    setProfile: (profile: Profile | null) => void;
    fetchProfile: (userId: string) => Promise<void>;
    signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    session: null,
    user: null,
    profile: null,
    isLoading: true,

    // Derived role – defaults to 'guest' when no session
    get role(): UserRole {
        return get().profile?.role ?? 'guest';
    },
    get isGuest() { return get().role === 'guest'; },
    get isCollector() { return ['collector', 'artist', 'admin'].includes(get().role); },
    get isArtist() { return ['artist', 'admin'].includes(get().role); },
    get isAdmin() { return get().role === 'admin'; },

    setSession: (session) =>
        set({ session, user: session?.user ?? null, isLoading: false }),

    setProfile: (profile) => set({ profile }),

    fetchProfile: async (userId: string) => {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();

        if (!error && data) {
            set({ profile: data as Profile });
        }
    },

    signOut: async () => {
        await supabase.auth.signOut();
        set({ session: null, user: null, profile: null });
    },
}));
