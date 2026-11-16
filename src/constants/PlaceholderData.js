// PLACEHOLDER DATA shared by the Rewards, Profile and Reward Details screens.
// Everything here is fake so the screens work before the backend exists.
// Search the screens for "API TODO" to see what the Supabase developer replaces.
// Put the real Supabase calls in src/services/ (for example rewardService.js, profileService.js).
// Points are read-only on the phone. The server checks the balance and takes points off.

// API TODO 1: the signed-in user's profile and level, from the "profiles" table.
export const currentUser = {
  name: 'Laxc',
  tagline: 'Making a difference, one item at a time',
  level: 'Eco Champion',
  nextLevel: 4,
  pointsToNextLevel: 800,
  levelProgress: 0.65, // 0 to 1, calculated by the server
};

// API TODO 2: the user's total EcoPoints, from the server.
export const totalPoints = 1500;

// API TODO 3: the user's impact numbers shown on the Profile screen, calculated by the server.
export const profileStats = [
  { id: 'items', icon: '♻️', value: '28', label: 'Items Recycled' },
  { id: 'waste', icon: '🗑️', value: '10kg', label: 'Waste Diverted' },
  { id: 'co2', icon: '🌿', value: '12kg', label: 'CO₂ Saved' },
  { id: 'streak', icon: '🔥', value: '7', label: 'Day Streak' },
];

// Steps shown on the Reward Details screen. API TODO: each reward can have its own steps.
const defaultSteps = [
  'Tap Continue and confirm you want to use your EcoPoints.',
  'Your voucher code appears in My Rewards.',
  'Show the code in store before you pay.',
];

// API TODO 4: the available rewards, from a rewards table.
// Fields needed: id, section ('popular', 'bills' or 'students'), name, subtitle, points (cost),
// type, details, steps, imageUrl and categories (list of 'food', 'bills', 'students', 'vouchers').
// The icon and colour stand in for images. The real gift-card supplier is not chosen yet, so the
// names and images should come from the database. Generic names are used on purpose.
export const rewards = [
  { id: 'r1', section: 'popular', name: 'Bakery Voucher', subtitle: 'Food Voucher', points: 500, icon: '🥐', color: '#F7E3B5', categories: ['food', 'vouchers'], type: 'In-Store Voucher', details: 'A voucher for a baked snack at a partner bakery.', steps: defaultSteps },
  { id: 'r2', section: 'popular', name: 'Burger Meal', subtitle: 'Food Voucher', points: 500, icon: '🍔', color: '#F9D6A5', categories: ['food', 'vouchers'], type: 'In-Store Voucher', details: 'A voucher for a regular meal at a partner restaurant.', steps: defaultSteps },
  { id: 'r3', section: 'popular', name: 'Hot Drink', subtitle: 'Coffee Voucher', points: 1000, icon: '☕', color: '#E8D5C4', categories: ['food', 'vouchers'], type: 'In-Store Voucher', details: 'A free hot drink at a partner coffee shop.', steps: defaultSteps },
  { id: 'r4', section: 'popular', name: 'Frappe', subtitle: 'Tall Drink', points: 500, icon: '🥤', color: '#D9EBD5', categories: ['food', 'vouchers'], type: 'In-Store Voucher', details: 'A tall cold drink at a partner coffee shop.', steps: defaultSteps },
  { id: 'r5', section: 'bills', name: 'Electricity Bill', subtitle: 'Bill Credit', points: 500, icon: '⚡', color: '#FFF1C2', categories: ['bills'], type: 'Bill Credit', details: 'Credit added to your electricity account.', steps: defaultSteps },
  { id: 'r6', section: 'bills', name: 'Water Bill', subtitle: 'Bill Credit', points: 500, icon: '💧', color: '#CDE8F7', categories: ['bills'], type: 'Bill Credit', details: 'Credit added to your water account.', steps: defaultSteps },
  { id: 'r7', section: 'bills', name: 'Home Bill', subtitle: 'Bill Credit', points: 500, icon: '🏠', color: '#D8D6F5', categories: ['bills'], type: 'Bill Credit', details: 'Credit added to your household account.', steps: defaultSteps },
  { id: 'r8', section: 'students', name: 'Online Shop', subtitle: '£10 Voucher', points: 1500, icon: '📦', color: '#E4E4E4', categories: ['students', 'vouchers'], type: 'Online Voucher', details: 'A £10 voucher for an online shop.', steps: defaultSteps },
  { id: 'r9', section: 'students', name: 'Grocery Store', subtitle: '£10 Grocery Voucher', points: 1950, icon: '🛒', color: '#DCE8F2', categories: ['students', 'vouchers'], type: 'In-Store Voucher', details: 'A £10 voucher for a partner grocery store.', steps: defaultSteps },
];