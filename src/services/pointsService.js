// POINTS SERVICE
//
// Reads the signed-in user's EcoPoints balance from Supabase.
// The balance comes from the read-only view "ecopoints_balances" (columns: user_id, balance).
// The app NEVER writes points. Only the server awards points or takes them off.

import { requireSupabase } from './supabase';

export async function fetchBalance() {
  const supabase = requireSupabase();

  const { data: userData } = await supabase.auth.getUser();
  if (!userData || !userData.user) {
    return 0;
  }

  const { data, error } = await supabase
    .from('ecopoints_balances')
    .select('balance')
    .eq('user_id', userData.user.id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  // A user with no points yet has no row, so show 0
  return data ? Number(data.balance) : 0;
}
