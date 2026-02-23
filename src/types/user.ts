import type { ArtCategory } from './artwork';



export type UserRole = 'guest' | 'collector' | 'artist' | 'admin';

export interface Profile {
    id: string;
    role: UserRole;
    name: string;
    avatar_url: string | null;
    bio: string | null;
    created_at: string;
}

// ─── Artist Application ───────────────────────────────────────────────────────

export type ApplicationStatus = 'pending' | 'approved' | 'rejected';

export interface ArtistApplication {
    id: string;
    user_id: string;
    portfolio_url: string;
    category: ArtCategory;
    proof_of_work_url: string;
    status: ApplicationStatus;
    admin_note: string | null;
    created_at: string;
}
