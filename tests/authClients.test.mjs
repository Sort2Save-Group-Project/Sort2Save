import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sdk = require('@supabase/supabase-js');
const babel = require('@babel/core');
const source = await readFile(new URL('../src/services/supabase.js', import.meta.url), 'utf8');
const { code } = babel.transformSync(source, {
  configFile: false, babelrc: false,
  plugins: ['@babel/plugin-transform-modules-commonjs'],
});

function fixture() {
  const values = new Map();
  const user = { id: '00000000-0000-4000-8000-000000000001', email: 'test@example.com', aud: 'authenticated', role: 'authenticated', user_metadata: { full_name: 'Test Student' } };
  const payload = Buffer.from(JSON.stringify({ sub: user.id, exp: Math.floor(Date.now() / 1000) + 3600 })).toString('base64url');
  const session = { access_token: `eyJhbGciOiJIUzI1NiJ9.${payload}.test`, refresh_token: 'test-refresh-token', token_type: 'bearer', expires_in: 3600, user };
  const requests = [];
  const fetch = async (url, options = {}) => {
    const path = new URL(url).pathname;
    requests.push({ path, body: options.body ? JSON.parse(options.body) : null });
    if (path.endsWith('/token') || path.endsWith('/verify')) return new Response(JSON.stringify(session), { status: 200 });
    if (path.endsWith('/logout')) return new Response(null, { status: 204 });
    if (path.endsWith('/user')) return new Response(JSON.stringify(user), { status: 200 });
    throw new Error(`Unexpected auth request: ${path}`);
  };
  const storage = {
    getItem: async (key) => values.get(key) ?? null,
    setItem: async (key, value) => { values.set(key, value); },
    removeItem: async (key) => { values.delete(key); },
  };
  function load() {
    const module = { exports: {} };
    const imports = {
      'react-native-url-polyfill/auto': {},
      '@react-native-async-storage/async-storage': storage,
      '@supabase/supabase-js': { ...sdk, createClient: (url, key, options) => sdk.createClient(url, key, { ...options, global: { fetch } }) },
    };
    vm.runInNewContext(code, {
      module, exports: module.exports,
      process: { env: { EXPO_PUBLIC_SUPABASE_URL: 'https://test.supabase.co', EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test' } },
      require: (name) => { if (!(name in imports)) throw new Error(name); return imports[name]; },
    });
    return module.exports;
  }
  return { load, values, requests };
}

test('the app client saves, restores and removes its session using configured storage', async () => {
  const { load, values } = fixture();
  const first = load().supabase;
  const { error } = await first.auth.signInWithPassword({ email: 'test@example.com', password: 'test-password' });
  assert.equal(error, null);
  assert.ok(values.size > 0);
  const restored = load().supabase;
  assert.equal((await restored.auth.getSession()).data.session.user.email, 'test@example.com');
  assert.equal((await restored.auth.signOut({ scope: 'local' })).error, null);
  const afterLogout = load().supabase;
  assert.equal((await afterLogout.auth.getSession()).data.session, null);
  first.auth.stopAutoRefresh();
  restored.auth.stopAutoRefresh();
  afterLogout.auth.stopAutoRefresh();
});

test('a recovery session does not persist or sign into the main client', async () => {
  const { load, values, requests } = fixture();
  const { supabase, createRecoveryClient } = load();
  await supabase.auth.getSession();
  const events = [];
  const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => events.push(event));
  const recovery = createRecoveryClient();
  const { error } = await recovery.auth.verifyOtp({ type: 'recovery', email: 'test@example.com', token: '123456' });
  assert.equal(error, null);
  assert.equal((await supabase.auth.getSession()).data.session, null);
  assert.equal(events.includes('SIGNED_IN'), false);
  assert.equal(events.includes('PASSWORD_RECOVERY'), false);
  assert.equal(values.size, 0);
  assert.equal(requests.find((request) => request.path.endsWith('/verify')).body.type, 'recovery');
  await recovery.auth.signOut({ scope: 'local' });
  subscription.unsubscribe();
  supabase.auth.stopAutoRefresh();
});
