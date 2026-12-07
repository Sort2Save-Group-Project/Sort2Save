// ACTIVITY SERVICE
//
// Reads the user's disposals and the EcoPoints they earned.
//   disposals:              id, user_id, bin_id, category_code, item_label, created_at
//   ecopoints_transactions: id, user_id, disposal_id, points, created_at, reward_redemption_id
//   bins:                   id, name, ...
// The tables are read separately and joined here, so no database relationship names are needed.
// The app only READS. Disposals and points are created by the server.

import { requireSupabase } from './supabase';

// How each waste category (waste_categories.code) is shown
const looks = {
  food: { icon: '🍎', title: 'Food Waste Disposed' },
  recycling: { icon: '♻️', title: 'Recycling Disposed' },
  paper: { icon: '📄', title: 'Paper/Card Disposed' },
  general: { icon: '🗑️', title: 'General Waste Disposed' },
  liquid: { icon: '💧', title: 'Liquid Waste Disposed' },
};

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Turns a timestamp into text such as "Today, 10:00 PM" or "5 Nov, 10:30 AM"
function formatTime(isoText) {
  const date = new Date(isoText);
  const now = new Date();

  const minutes = String(date.getMinutes()).padStart(2, '0');
  const suffix = date.getHours() >= 12 ? 'PM' : 'AM';
  const hours = date.getHours() % 12 || 12;
  const clock = hours + ':' + minutes + ' ' + suffix;

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (date.toDateString() === now.toDateString()) {
    return 'Today, ' + clock;
  }
  if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday, ' + clock;
  }
  return date.getDate() + ' ' + months[date.getMonth()] + ', ' + clock;
}

async function getUserId() {
  const { data } = await requireSupabase().auth.getUser();
  return data && data.user ? data.user.id : null;
}

// The latest disposals, newest first. Each item: id, type, icon, title, place, time, points.
export async function fetchActivities(limit = 20) {
  const supabase = requireSupabase();
  const userId = await getUserId();
  if (!userId) {
    return [];
  }

  const { data: disposals, error } = await supabase
    .from('disposals')
    .select('id, bin_id, category_code, item_label, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    throw error;
  }
  if (disposals.length === 0) {
    return [];
  }

  const disposalIds = disposals.map((disposal) => disposal.id);
  const binIds = [...new Set(disposals.map((disposal) => disposal.bin_id).filter(Boolean))];

  const [transactions, bins] = await Promise.all([
    supabase.from('ecopoints_transactions').select('disposal_id, points').in('disposal_id', disposalIds),
    binIds.length > 0
      ? supabase.from('bins').select('id, name').in('id', binIds)
      : Promise.resolve({ data: [], error: null }),
  ]);

  if (transactions.error) {
    throw transactions.error;
  }
  if (bins.error) {
    throw bins.error;
  }

  const pointsByDisposal = {};
  transactions.data.forEach((transaction) => {
    pointsByDisposal[transaction.disposal_id] =
      (pointsByDisposal[transaction.disposal_id] || 0) + transaction.points;
  });

  const nameByBin = {};
  bins.data.forEach((bin) => {
    nameByBin[bin.id] = bin.name;
  });

  return disposals.map((disposal) => {
    const look = looks[disposal.category_code] || looks.general;
    return {
      id: disposal.id,
      type: disposal.category_code,
      icon: look.icon,
      title: look.title,
      place: nameByBin[disposal.bin_id] || 'Smart bin',
      time: formatTime(disposal.created_at),
      points: pointsByDisposal[disposal.id] || 0,
    };
  });
}

// The impact numbers for a period: 'This Week', 'This Month' or 'All Time'.
// Returns { disposals, pointsEarned }. There is no weight column yet, so food saved and
// trees equivalent cannot be worked out.
export async function fetchImpact(period) {
  const supabase = requireSupabase();
  const userId = await getUserId();
  if (!userId) {
    return { disposals: 0, pointsEarned: 0 };
  }

  let since = null;
  const now = new Date();
  if (period === 'This Month') {
    since = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  } else if (period === 'This Week') {
    since = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  }

  let disposalQuery = supabase
    .from('disposals')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId);
  let pointsQuery = supabase
    .from('ecopoints_transactions')
    .select('points')
    .eq('user_id', userId)
    .gt('points', 0);

  if (since) {
    disposalQuery = disposalQuery.gte('created_at', since);
    pointsQuery = pointsQuery.gte('created_at', since);
  }

  const [disposalResult, pointsResult] = await Promise.all([disposalQuery, pointsQuery]);

  if (disposalResult.error) {
    throw disposalResult.error;
  }
  if (pointsResult.error) {
    throw pointsResult.error;
  }

  const pointsEarned = pointsResult.data.reduce((total, row) => total + row.points, 0);
  return { disposals: disposalResult.count || 0, pointsEarned };
}
