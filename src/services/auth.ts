import { supabase, mapSupabaseUser } from '@app/supabase';

// Registra un usuario con correo y contraseña usando Supabase.
export const registerWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  return {
    user: mapSupabaseUser(data.user),
    session: data.session,
  };
};

// Inicia sesión con correo y contraseña desde Supabase.
export const loginWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  return {
    user: mapSupabaseUser(data.user),
    session: data.session,
  };
};

// Inicia el flujo de OAuth de Google con Supabase.
export const signInByGoogle = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
  });

  if (error) {
    throw error;
  }

  if (data.url) {
    // Redirige al flujo de OAuth de Supabase / Google.
    window.location.href = data.url;
  }

  return data;
};
