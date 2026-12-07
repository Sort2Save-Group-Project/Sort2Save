import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { requireSupabase } from './supabase';

export const scanCategories = {
  recycling: { label: 'Recyclables', icon: '♻️' },
  general: { label: 'General Waste', icon: '🗑️' },
  liquid: { label: 'Liquid Waste', icon: '💧' },
  food: { label: 'Food Waste', icon: '🍎' },
};

async function invokeScan(body) {
  const { data, error } = await requireSupabase().functions.invoke('sort-waste', { body });
  if (error) {
    const details = await error.context?.json?.().catch(() => null);
    throw new Error(details?.message || 'Could not reach the scan service. Please try again.');
  }
  if (!data?.status) throw new Error('The scan service returned an unexpected response.');
  return data;
}

export async function classifyWastePhoto(photo) {
  const image = ImageManipulator.manipulate(photo.uri);
  // Keep detail legible while sending a much smaller image to Qwen.
  if (Math.max(photo.width, photo.height) > 768) {
    image.resize(photo.width >= photo.height ? { width: 768 } : { height: 768 });
  }
  const rendered = await image.renderAsync();
  const saved = await rendered.saveAsync({ format: SaveFormat.JPEG, compress: 0.7, base64: true });
  if (!saved.base64) throw new Error('Could not prepare the photo. Please take another.');
  return invokeScan({ action: 'classify', image: saved.base64 });
}

export function verifyWasteQr(attemptId, code) {
  return invokeScan({ action: 'verify', attemptId, code });
}
