// PROFILE SERVICE
//
// Reads the signed-in user's name from the Supabase "profiles" table
// (columns: id, display_name, created_at).

import { requireSupabase } from './supabase';

async function getUser() {
  const { data } = await requireSupabase().auth.getUser();
  return data ? data.user : null;
}

export async function fetchDisplayName() {
  const user = await getUser();
  if (!user) {
    return '';
  }

  const { data, error } = await requireSupabase()
    .from('profiles')
    .select('display_name')
    .eq('id', user.id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  // Fall back to the name given at sign up, then to the start of the email address
  if (data && data.display_name) {
    return data.display_name;
  }
  if (user.user_metadata && user.user_metadata.full_name) {
    return user.user_metadata.full_name;
  }
  return user.email ? user.email.split('@')[0] : '';
}

// The profiles table has no member id column, so the card shows a short code
// made from the start of the user's id. Ask the backend developer if they want a real one.
export async function fetchMemberId() {
  const user = await getUser();
  return user ? 'S2S-' + user.id.slice(0, 6).toUpperCase() : '';
}
