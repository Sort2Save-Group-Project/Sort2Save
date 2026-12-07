import { createClient } from 'npm:@supabase/supabase-js@2.118.0';
import { classifyImage } from './qwen.ts';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const qrPrefix = 'sort2save:bin:v1:';
const maxImageLength = 1_400_000;
const maxBodyBytes = maxImageLength + 256;
const json = (data: unknown, status = 200) => Response.json(data, { status });

// The photo is resized on the phone. Bound the body even when there is no Content-Length.
async function readInput(request: Request) {
  if (!request.body || Number(request.headers.get('content-length')) > maxBodyBytes) throw new Error('Invalid body size');
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let body = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBodyBytes) {
      await reader.cancel();
      throw new Error('Invalid body size');
    }
    body += decoder.decode(value, { stream: true });
  }
  return JSON.parse(body + decoder.decode());
}

Deno.serve(async (request) => {
  if (request.method !== 'POST') return json({ message: 'Use POST.' }, 405);
  const auth = request.headers.get('Authorization')?.match(/^Bearer (\S+)$/i);
  if (!auth) return json({ message: 'Log in before scanning.' }, 401);

  const url = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !anonKey || !serviceKey) return json({ message: 'The scan service is not configured.' }, 503);
  const options = { auth: { persistSession: false, autoRefreshToken: false } };

  try {
    const sessionClient = createClient(url, anonKey, options);
    const { data: { user }, error: authError } = await sessionClient.auth.getUser(auth[1]);
    if (authError || !user) return json({ message: 'Log in again before scanning.' }, 401);

    let input;
    try { input = await readInput(request); }
    catch { return json({ message: 'Send a valid request or retake the photo.' }, 400); }
    const db = createClient(url, serviceKey, options);

    if (input?.action === 'verify') {
      if (typeof input.attemptId !== 'string' || !uuid.test(input.attemptId)) {
        return json({ status: 'expired' });
      }
      const token = typeof input.code === 'string' && input.code.startsWith(qrPrefix)
        ? input.code.slice(qrPrefix.length) : '';
      if (!uuid.test(token)) return json({ status: 'invalid_qr' });
      const { data, error } = await db.rpc('verify_disposal_qr', {
        p_user_id: user.id, p_attempt_id: input.attemptId, p_token: token,
      });
      if (error) {
        console.error('Disposal verification failed', error.code);
        return json({ message: 'Could not check the QR code. Please try again.' }, 503);
      }
      return json(data);
    }

    if (input?.action !== 'classify') return json({ message: 'Unknown scan action.' }, 400);
    const image = input.image;
    if (typeof image !== 'string' || image.length > maxImageLength || image.length % 4 !== 0 ||
        !image.startsWith('/9j/') || !/^[A-Za-z0-9+/]+={0,2}$/.test(image)) {
      return json({ message: 'Retake the photo and try again.' }, 400);
    }
    const apiKey = Deno.env.get('DASHSCOPE_API_KEY');
    const model = Deno.env.get('QWEN_MODEL')?.trim();
    if (!apiKey || !model) return json({ message: 'Photo analysis is not configured yet.' }, 503);
    const { data: attemptId, error: reserveError } = await db.rpc('reserve_disposal_attempt', { p_user_id: user.id });
    if (reserveError) {
      console.error('Disposal reservation failed', reserveError.code);
      return json({ message: 'Could not start a scan. Please try again.' }, 503);
    }
    if (!attemptId) return json({ message: 'You have reached the hourly photo limit. Try again later.' }, 429);

    let result;
    try { result = await classifyImage(image, apiKey, model); }
    catch { return json({ message: 'Photo analysis is temporarily unavailable. Please try again.' }, 502); }
    if (result.category === 'reject') return json({ status: 'rejected', reason: result.reason });

    const { error: saveError } = await db.from('disposal_attempts')
      .update({ category_code: result.category, item_label: result.item }).eq('id', attemptId).eq('user_id', user.id);
    if (saveError) {
      console.error('Disposal classification save failed', saveError.code);
      return json({ message: 'Could not save the classification. Please try again.' }, 503);
    }
    return json({ status: 'classified', attemptId, category: result.category, item: result.item });
  } catch {
    return json({ message: 'The scan service is unavailable. Please try again.' }, 503);
  }
});
