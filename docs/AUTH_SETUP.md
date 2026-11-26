# Supabase authentication

## Connect your checkout

Use the university **Sort2Save** project. Fill these existing entries in the ignored root `.env.local` from that project's Connect panel:

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Only use a publishable key (or a legacy anon key). Expo embeds public configuration in the app. Never use a Supabase secret/service-role key here. Each teammate needs their own local copy of this configuration; do not commit `.env.local`.

Stop Expo and restart after changing these values:

```sh
npm start -- --clear
```

## Hosted project setup

The agreed prototype flow uses email/password signup **without email confirmation**. In the **Sort2Save** dashboard, open **Authentication → Sign In / Providers → Email**, turn **Confirm Email** off and save. Leave email sign-in and new signups enabled. This hosted setting still needs applying; changing app files cannot change it.

With confirmation disabled, Supabase returns a session during signup and the app opens Home automatically. A confirmation email, code or SMTP provider is not required for this signup/login flow. Email ownership is not verified in this mode. See [Supabase's configuration documentation](https://supabase.com/docs/guides/auth/general-configuration).

Supabase Auth manages the accounts without a separate profile row. The signup name is saved as `user_metadata.full_name` for display. The `profiles` table is available for future profile editing.

Existing accounts created while confirmation was enabled may still need attention. If an existing account returns `email_not_confirmed`, follow its existing confirmation link or have the project owner inspect it in Authentication → Users. Do not delete accounts to resolve this without checking their data.

### Optional password recovery (not configured)

Password recovery is separate from signup confirmation: a reset still needs proof of account ownership. The reset screen and service are implemented, but the code-email delivery is not configured. The app keeps this feature unavailable by default. This does not block normal signup/login.

If password recovery is enabled later:

1. Configure an email provider under **Authentication → Emails → SMTP Settings**. Keep SMTP credentials in Supabase, never in the mobile app or Git.
2. Set the **Reset password** email body to [recovery.html](../supabase/templates/recovery.html), with subject `Reset your Sort2Save password`.
3. Set `EXPO_PUBLIC_PASSWORD_RESET_ENABLED=true` in `.env.local` and restart Expo to test that the email contains a code, the app accepts it, and the new password works. Keep it false until delivery is ready.

New free-tier projects using Supabase's default mail service cannot customize templates; custom SMTP permits customization. See [the free-tier change](https://supabase.com/changelog/46599-changes-to-email-template-customisation-on-free-tier). No email provider is required unless this optional feature is enabled.

## What the code does

- `src/services/supabase.js` creates one client and saves sessions with AsyncStorage.
- `src/context/AuthContext.jsx` restores the saved session, listens for login/logout, and manages token refresh while the app is active.
- `App.jsx` shows Welcome/Login/SignUp until a session exists, then mounts the main tabs. Login/logout discard the previous navigation history.
- SignUp submits name, email and password. Successful authentication opens Home automatically. If the server still demands confirmation, the app reports it rather than opening Home without a session.
- Login checks credentials with Supabase. Failed login leaves the user on the login screen.
- Profile shows the account's name/email and provides Log out for this device.
- Forgot password requests a recovery email, verifies its code, and lets the user set a new password. Recovery uses a separate in-memory client, so verification does not accidentally open Home or overwrite the main saved session. The user logs in normally afterward.

Passwords and tokens are not printed or saved manually. The SDK manages session storage. Navigation gating is a UI feature; any future database tables still need server-side access policies.

## Phone test checklist

Run these against Sort2Save after entering its configuration. These are manual acceptance checks, not claims that they have already passed:

1. Launch without a session: Welcome appears and the main tabs are unavailable.
2. Submit empty fields, mismatched passwords and unchecked terms: signup stays on the form with a clear message.
3. With Confirm Email disabled, create an account using an email you control. Home should open immediately without a code. Check Authentication → Users in the Sort2Save dashboard.
4. Log out from Profile, then try an incorrect password: Home must stay inaccessible.
5. Log in correctly: Home and Profile display the account name. Close/reopen the app: the session should restore.
6. Log out: Welcome returns, back navigation must not reopen Home, and restarting must remain logged out.
7. Use a second test account you control: no previous account's name should remain.
8. Test without connectivity: errors should be visible and buttons should become usable again after the request finishes.
9. After installing the recovery template, request a password reset. An incorrect/expired code must fail. A valid code must open the new-password form while Home stays unavailable. Save the new password, then verify that login accepts it and rejects the old password.

## Automated checks

```sh
npm run test:auth
```

The tests cover session persistence/logout using the installed Supabase SDK with mocked HTTP responses, isolation of recovery sessions, invalid/missing codes, password validation, server errors and cancellation. They do not send emails or verify the hosted SMTP configuration. iOS and Android export builds also passed on 19 November 2026.

## Not connected yet

Google sign-in remains a placeholder. The hosted Confirm Email toggle must be turned off and signup/login tested on a phone. Optional password recovery still requires email setup and a real end-to-end test. Rewards, points, bins and activity data are still demonstrations; authentication does not make those values real. No AI classification, reward redemption, custom database schema or cloud functions were added in this change.

Reference: [Supabase React Native authentication](https://supabase.com/docs/guides/auth/quickstarts/react-native).
