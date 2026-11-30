// BIN SERVICE
//
// Reads the smart bins from Supabase.
//   bins:           id, name, address, latitude, longitude, is_active
//   bin_categories: bin_id, category_code   (which waste types each bin accepts)
// The two tables are read separately and joined here.
//
// Distance from the user is not worked out yet: that needs the phone's location
// (the expo-location package) and a map package. Until then each bin has distance: null.

import { requireSupabase } from './supabase';

export async function fetchBins() {
  const supabase = requireSupabase();

  const { data: bins, error } = await supabase
    .from('bins')
    .select('id, name, address, latitude, longitude, is_active')
    .eq('is_active', true)
    .order('name', { ascending: true });

  if (error) {
    throw error;
  }
  if (bins.length === 0) {
    return [];
  }

  const { data: links, error: linkError } = await supabase
    .from('bin_categories')
    .select('bin_id, category_code')
    .in('bin_id', bins.map((bin) => bin.id));

  if (linkError) {
    throw linkError;
  }

  const typesByBin = {};
  links.forEach((link) => {
    if (!typesByBin[link.bin_id]) {
      typesByBin[link.bin_id] = [];
    }
    typesByBin[link.bin_id].push(link.category_code);
  });

  return bins.map((bin) => ({
    id: bin.id,
    name: bin.name,
    address: bin.address || '',
    latitude: bin.latitude,
    longitude: bin.longitude,
    types: typesByBin[bin.id] || [],
    distance: null,
  }));
}
