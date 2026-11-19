import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// Load the pure JavaScript service without changing Expo's package/module settings.
const source = await readFile(new URL('../src/services/passwordRecovery.js', import.meta.url), 'utf8');
const { createPasswordRecovery } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);

function setup(overrides = {}) {
  const calls = [];
  const auth = {
    resetPasswordForEmail: async (email) => { calls.push(['request', email]); return { error: null }; },
    verifyOtp: async (args) => { calls.push(['verify', args]); return { data: { session: { user: { id: 'test' } } }, error: null }; },
    updateUser: async (args) => { calls.push(['update', args]); return { error: null }; },
    signOut: async (args) => { calls.push(['signOut', args]); return { error: null }; },
    ...overrides,
  };
  return { recovery: createPasswordRecovery({ auth }), calls };
}

test('a password cannot be changed without verifying a recovery code', async () => {
  const { recovery, calls } = setup();
  await assert.rejects(recovery.update('new-password', 'new-password'), /Verify/);
  assert.deepEqual(calls, []);
});

test('invalid and expired codes never authorize a password change', async () => {
  const { recovery, calls } = setup({ verifyOtp: async () => ({ error: new Error('Code expired') }) });
  await assert.rejects(recovery.verify('test@example.com', '000000'), /expired/);
  await assert.rejects(recovery.update('new-password', 'new-password'), /Verify/);
  assert.equal(calls.filter(([method]) => method === 'update').length, 0);
});

test('a verification response without a session does not authorize changes', async () => {
  const { recovery } = setup({ verifyOtp: async () => ({ data: { session: null }, error: null }) });
  await assert.rejects(recovery.verify('test@example.com', '123456'), /reset session/);
  await assert.rejects(recovery.update('new-password', 'new-password'), /Verify/);
});

test('successful recovery uses recovery verification and ends its temporary session', async () => {
  const { recovery, calls } = setup();
  await recovery.request(' test@example.com ');
  await recovery.verify(' test@example.com ', ' 123456 ');
  await assert.rejects(recovery.update('short', 'short'), /6 characters/);
  await assert.rejects(recovery.update('new-password', 'different'), /not match/);
  await recovery.update('new-password', 'new-password');
  assert.deepEqual(calls, [
    ['request', 'test@example.com'],
    ['verify', { type: 'recovery', email: 'test@example.com', token: '123456' }],
    ['update', { password: 'new-password' }],
    ['signOut', { scope: 'local' }],
  ]);
  await assert.rejects(recovery.update('another-password', 'another-password'), /ended/);
});

test('server password policy errors stay visible and allow a corrected retry', async () => {
  let attempts = 0;
  const { recovery } = setup({ updateUser: async () => ({ error: ++attempts === 1 ? new Error('Password is too weak') : null }) });
  await recovery.verify('test@example.com', '123456');
  await assert.rejects(recovery.update('new-password', 'new-password'), /too weak/);
  await recovery.update('better-password', 'better-password');
  assert.equal(attempts, 2);
});

test('leaving the screen while verification is pending discards the resulting session', async () => {
  let resolve;
  const { recovery, calls } = setup({ verifyOtp: () => new Promise((done) => { resolve = done; }) });
  const pending = recovery.verify('test@example.com', '123456');
  await recovery.dispose();
  resolve({ data: { session: { user: { id: 'test' } } }, error: null });
  await assert.rejects(pending, /ended/);
  await assert.rejects(recovery.update('new-password', 'new-password'), /ended/);
  assert.equal(calls.filter(([method]) => method === 'update').length, 0);
  assert.equal(calls.filter(([method]) => method === 'signOut').length, 2);
});

test('cleanup failure does not misreport a successful password change', async () => {
  const { recovery } = setup({ signOut: async () => { throw new Error('Offline'); } });
  await recovery.verify('test@example.com', '123456');
  await recovery.update('new-password', 'new-password');
  await assert.rejects(recovery.verify('test@example.com', '123456'), /ended/);
});
