// REWARD SERVICE
//
// Reads the rewards from the Supabase "rewards" table and shapes each row the way the
// screens expect (the same field names the old placeholder data used).
//
// rewards columns: id, name, subtitle, description, points_cost, section, categories (list),
// image_url, is_active.
// The table has no icon, colour, type or steps, so those are filled in here.
// Redeeming a reward is NOT done here: it must be one server step (a Supabase function).

import { requireSupabase } from './supabase';

// How each section looks until the rewards have images (image_url)
const sectionLook = {
  popular: { icon: '🎁', color: '#F7E3B5', type: 'Voucher' },
  bills: { icon: '💡', color: '#CDE8F7', type: 'Bill Credit' },
  students: { icon: '🎓', color: '#DCE8F2', type: 'Voucher' },
};

// Shown on the Reward Details screen for every reward
const defaultSteps = [
  'Tap Continue and confirm you want to use your EcoPoints.',
  'Your voucher code appears in My Rewards.',
  'Show the code in store before you pay.',
];

function toReward(row) {
  const look = sectionLook[row.section] || sectionLook.popular;

  return {
    id: row.id,
    name: row.name,
    subtitle: row.subtitle || '',
    details: row.description || '',
    points: row.points_cost,
    section: row.section,
    categories: row.categories || [],
    imageUrl: row.image_url,
    icon: look.icon,
    color: look.color,
    type: look.type,
    steps: defaultSteps,
  };
}

export async function fetchRewards() {
  const { data, error } = await requireSupabase()
    .from('rewards')
    .select('id, name, subtitle, description, points_cost, section, categories, image_url, is_active')
    .eq('is_active', true)
    .order('points_cost', { ascending: true });

  if (error) {
    throw error;
  }

  return data.map(toReward);
}
