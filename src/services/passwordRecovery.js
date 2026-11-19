// A separate, temporary auth client keeps recovery out of the app's saved session.
export function createPasswordRecovery(client) {
  let verified = false;
  let disposed = false;

  function ensureActive() {
    if (disposed) throw new Error('This reset attempt has ended. Please start again.');
  }

  return {
    async request(email) {
      ensureActive();
      const { error } = await client.auth.resetPasswordForEmail(email.trim());
      if (error) throw error;
    },
    async verify(email, code) {
      ensureActive();
      verified = false;
      const { data, error } = await client.auth.verifyOtp({
        type: 'recovery', email: email.trim(), token: code.trim(),
      });
      if (disposed) {
        await client.auth.signOut({ scope: 'local' });
        ensureActive();
      }
      if (error) throw error;
      if (!data?.session) throw new Error('The code did not create a reset session. Request a new code.');
      verified = true;
    },
    async update(password, confirmation) {
      ensureActive();
      if (!verified) throw new Error('Verify your email code first.');
      if (password.length < 6) throw new Error('Use at least 6 characters.');
      if (password !== confirmation) throw new Error('The passwords do not match.');
      const { error } = await client.auth.updateUser({ password });
      if (error) throw error;
      verified = false;
      disposed = true;
      // A cleanup failure must not report that the successful password change failed.
      try { await client.auth.signOut({ scope: 'local' }); } catch { /* memory-only client */ }
    },
    async dispose() {
      disposed = true;
      verified = false;
      try { await client.auth.signOut({ scope: 'local' }); } catch { /* memory-only client */ }
    },
  };
}
