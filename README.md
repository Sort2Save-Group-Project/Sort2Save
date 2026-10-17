# Sort2Save

University mobile app built with React Native, JavaScript, Expo and Supabase.

The project targets **Expo SDK 57** to match the team's Expo Go client (reported version 57.0.9, supporting SDK 57). The Expo Go app version and project package patch version do not need to be identical; the supported SDK must match. After changing SDK versions, stop the running development server and run `npm start -- --clear`, then scan the newly displayed QR code. Coordinate SDK upgrades with the team's installed Expo Go support.

## Current state

Scaffolding only: dependencies, configuration, environment templates and empty folders. No application JavaScript, screens, database tables or server functions have been implemented. There is deliberately no `App.js`; the app cannot render or bundle until the team writes its entry screen. The start commands are prepared for that next stage.

## Intended app

1. Create an account and sign in.
2. Take a photo of an item or food waste.
3. Ask an image-capable AI service which waste category applies.
4. Scan a QR code representing the matching bin.
5. Earn points and view the balance.
6. Exchange points for gift-card rewards.

QR codes simulate bins for this prototype. A scan does not prove physical disposal. The council dashboard, underground hardware, NFC and fill sensors are outside this scaffold. Maps, referrals and leaderboards are not part of the initial setup. Actual gift-card fulfilment and the AI provider remain undecided.

## Team setup

Use Node.js 24 and npm. `.nvmrc` records the Node major version; if you use nvm, run `nvm install` and `nvm use`.

After cloning:

```sh
npm ci
cp .env.example .env.local
```

Fill in the public Supabase project URL and publishable key when a Supabase project exists. Dependencies are already installed on the lead developer's machine. Commit both `package.json` and `package-lock.json` whenever dependencies change; teammates use `npm ci` to install the locked versions.

```sh
npm run check:dependencies
```

Once `App.js` has been implemented, use `npm start` for the Expo development server, `npm run ios` for an installed iOS simulator, or `npm run android` for an installed Android emulator/device. Native build tools and simulators are separate from npm dependencies. This scaffold does not install Xcode or Android Studio, create cloud accounts, or deploy anything.

## Dependencies

| Package | Purpose when implementation begins |
| --- | --- |
| Expo, React, React Native | Mobile framework and development tooling |
| Expo Camera | Photograph waste and scan QR codes |
| Expo Status Bar | Control the mobile status bar |
| React Navigation native stack and bottom tabs | Screen navigation |
| React Native Screens and Safe Area Context | Native navigation and device inset support |
| Supabase JavaScript client | Authentication, database, storage and function access |
| AsyncStorage and React Native URL Polyfill | Supabase session persistence and URL support |

Expo selects compatible native dependency versions. No provider-specific AI SDK is installed because the provider has not been chosen; the future backend can use its HTTP API. No extra QR scanner package is needed because Expo Camera handles QR codes.

## Folders

```text
assets/
  fonts/             Future font files
  images/            Future app images
src/
  components/        Reusable interface elements
  screens/           App screens
  navigation/        Screen and tab navigation
  hooks/             Shared React hooks
  context/           Shared app state
  services/          Mobile-side Supabase and backend calls
  utils/             Small shared helpers
  constants/         Shared values such as waste categories
supabase/
  functions/         Future server-side AI and reward logic
  migrations/        Future database schema changes
docs/                Project and collaboration notes
tests/               Future tests
```

Empty folders contain `.gitkeep` placeholders because Git tracks files rather than empty directories. They contain no implementation. Supabase folders reserve space only; local Supabase tooling/configuration and database services have not been initialized.

## Environment and backend boundary

The root `.env.local` is ignored by Git. `.env.example` is the safe template teammates copy. Expo exposes `EXPO_PUBLIC_` values in the installed app, so these must never contain secrets. A public Supabase key is intended for client use; data access must later be controlled with authentication and Row Level Security policies.

An AI key must live on the backend, not inside the mobile app. `supabase/functions/.env.example` provides a backend-only template, with an ignored `.env.local` beside it. When local functions are implemented, explicitly pass that file to the Supabase CLI; production uses Supabase function secrets. No credentials are present and no API calls are implemented.

The planned backend should classify images, validate the expected QR/bin category and award points once per disposal attempt. Points and redemption balances must be updated atomically on the server; the phone should not be allowed to assign itself points. These are future implementation requirements, not completed functionality.

See [the Git guide](docs/GIT_WORKFLOW.md) for publishing this scaffold and working together.

## Scaffold verification

The installed top-level dependency tree resolves, Expo can read the app configuration, and Git ignores both local environment files and `node_modules`. No app runtime tests were run because application code is intentionally absent.

On 17 October 2026, npm audit reported 22 affected dependency entries (15 high, 7 moderate) through Expo/React Native tooling, rooted in `braces`, `node-forge` and `uuid`. A compatible `npm audit fix` was applied, but these reports remain. npm's suggested forced fix would downgrade Expo to SDK 44, so it was not applied. Recheck upstream fixes before deployment; this scaffold is not a production security sign-off.

## Official references

- [Expo SDK and version compatibility](https://docs.expo.dev/versions/latest/)
- [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/)
- [Expo environment variables](https://docs.expo.dev/guides/environment-variables/)
- [Supabase React Native authentication setup](https://supabase.com/docs/guides/auth/quickstarts/react-native)
- [React Navigation setup](https://reactnavigation.org/docs/getting-started/)
