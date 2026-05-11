import { createClient, type User as SupabaseUser } from '@supabase/supabase-js';

const { VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY } = import.meta.env;

export const supabase = createClient(VITE_SUPABASE_URL || 'https://dummy.supabase.co', VITE_SUPABASE_ANON_KEY || 'dummy_key');

export interface AuthUser {
  id: string;
  email?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
  metadata?: {
    creationTime?: string | null;
  };
}

export const mapSupabaseUser = (user: SupabaseUser | null): AuthUser | null => {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    displayName:
      user.user_metadata?.full_name ?? user.user_metadata?.name ?? null,
    photoURL:
      user.user_metadata?.avatar_url ?? user.user_metadata?.avatar ?? null,
    metadata: {
      creationTime: user.created_at ?? null,
    },
  };
};
