# Sort2Save

University mobile app built with React Native, JavaScript, Expo and Supabase.

The project targets **Expo SDK 58** to match the team's Expo Go client (reported version 58.0.17 , supporting SDK 58). The Expo Go app version and project package patch version do not need to be identical; the supported SDK must match. After changing SDK versions, stop the running development server and run `npm start -- --clear`, then scan the newly displayed QR code. Coordinate SDK upgrades with the team's installed Expo Go support.

## Current state

The app uses Supabase for email/password login, saved sessions, points, bins, activity and the reward catalogue. See the [authentication setup and phone checks](docs/AUTH_SETUP.md). The photo and QR flow requires the Edge Function and Alibaba Cloud setup below. Gift-card fulfilment is still planned.

## Intended app

1. Create an account and sign in.
2. Take a photo of an item or food waste.
3. Ask an image-capable AI service which waste category applies.
4. Scan a QR code representing the matching bin.
5. Earn points and view the balance.
6. Exchange points for gift-card rewards.

Printed QR codes simulate bins for this prototype. A scan does not prove physical disposal. The council dashboard, underground hardware and fill sensors are outside the prototype.

## Team setup

Use Node.js 24 and npm. `.nvmrc` records the Node major version; if you use nvm, run `nvm install` and `nvm use`.

After cloning:

```sh
npm ci
cp .env.example .env.local        # macOS/Linux
Copy-Item .env.example .env.local  # Windows PowerShell
```

Fill in the public URL and publishable key from the Sort2Save Supabase project (see docs/AUTH_SETUP.md). Commit both `package.json` and `package-lock.json` whenever dependencies change; teammates use `npm ci` to install the locked versions.

```sh
npm run check:dependencies
```

Use `npm start` for the Expo development server, `npm run ios` for an installed iOS simulator, or `npm run android` for an installed Android emulator/device. Native build tools and simulators are separate from npm dependencies. This scaffold does not install Xcode or Android Studio, create cloud accounts, or deploy anything.

## Running the app

Always be in the folder that contains `package.json` (for example `cd C:\Projects\Sort2Save` on Windows).

```sh
npx expo start              # shows a QR code, scan it with Expo Go
npm run web                 # open in the browser
npx expo start -c           # clear the cache (use if the phone shows an old version)
npx expo start --tunnel     # use if the QR code won't connect (e.g. university Wi-Fi)
```

### Shortcuts while Expo is running

| Key | Action |
| --- | --- |
| `r` | Reload the app |
| `w` | Open in the browser |
| `Ctrl + C` | Stop the server |

### Install and fix

```sh
npm ci                      # install the exact locked versions after cloning
npm install                 # only when you are deliberately adding or updating packages
npx expo install --check    # fix package version mismatches
npx expo-doctor             # check the project for problems
```

### Icons

The bottom tab bar uses icons from `@expo/vector-icons`, and the login screen draws its graphics with `react-native-svg`. You do not download any icon files. Both are packages listed in `package.json`, so `npm ci` installs them for you after cloning.

To add or repair them, always use the Expo command so the version matches the SDK:

```sh
npx expo install @expo/vector-icons
npx expo install react-native-svg
npx expo start -c           # restart with a clean cache afterwards
```

Use them in a screen like this:

```jsx
import { Ionicons } from '@expo/vector-icons';

<Ionicons name="home-outline" size={24} color="#008F4C" />
```

Browse the available icon names at [icons.expo.fyi](https://icons.expo.fyi) (choose Ionicons).

## Common problems

- **"package.json does not exist":** you are in the wrong folder. `cd` into `Sort2Save` first.
- **"expo is not recognized":** use `npx expo start`, not `expo start`.
- **Port 8081 in use:** type `Y` to use 8082, or close old terminals.
- **Phone shows the old app:** press `r`, then run `npx expo start -c`.
- **Phone cannot connect:** the phone and PC must be on the same Wi-Fi, or use `npx expo start --tunnel`.
- **"Unable to resolve @expo/vector-icons" or "react-native-svg":** run `npm ci`. If it is still missing, run `npx expo install @expo/vector-icons` (or `react-native-svg`), then `npx expo start -c`.
- **Icons show as "?" or empty boxes:** run `npx expo install expo-font`, restart with `npx expo start -c`, then fully close and reopen Expo Go.
- **Slow installs or sync errors:** keep the project out of OneDrive, because `node_modules` is huge.

## Working with Git (quick reference)

The full guide is in [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md). The short version:

- **`main` is protected by convention.** Never commit or push directly to `main`. All work goes through a branch and a pull request (PR).
- **One branch per task**, named `type/short-description`, for example `feature/camera-screen` or `fix/login-crash`.
- **At least one teammate reviews** every PR before it is merged.
- **Never commit secrets.** `.env.local` and `supabase/functions/.env.local` must stay untracked.
- **Never commit `node_modules`.** It must be listed in `.gitignore`.

### Everyday cycle

```sh
# 1. Start from the latest main
git switch main
git pull origin main

# 2. Create your branch
git switch -c feature/your-task

# 3. Work, then check what changed
git status
git diff

# 4. Stage and commit small, meaningful steps
git add <files>
git commit -m "feat: add camera permission screen"

# 5. Push your branch (first push sets upstream)
git push -u origin feature/your-task

# 6. Open a pull request on GitHub into main
```

### Staying up to date

```sh
git fetch origin
git switch feature/your-task
git merge origin/main        # bring the latest main into your branch
npm ci                       # if package-lock.json changed
```

### Switching to an existing branch

```sh
git branch -a                  # list branches
git switch feature/your-task   # no -c, because the branch already exists
```

`git switch -c` only creates new branches and fails if the name is taken.

### After your PR is merged

```sh
git switch main
git pull origin main
git branch -d feature/your-task
```

### If something goes wrong

Local `main` ahead of GitHub, push rejected, "branch already exists" and other common errors are covered in section 13 of [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md).

### Commit message prefixes

| Prefix | Use for |
| --- | --- |
| `feat:` | A new feature |
| `fix:` | A bug fix |
| `docs:` | Documentation only |
| `chore:` | Dependencies, config, tooling |
| `refactor:` | Code change with no behaviour change |
| `test:` | Adding or updating tests |

## Dependencies

| Package | Purpose when implementation begins |
| --- | --- |
| Expo, React, React Native | Mobile framework and development tooling |
| Expo Camera | Photograph waste and scan QR codes |
| Expo Status Bar | Control the mobile status bar |
| React Navigation native stack and bottom tabs | Screen navigation |
| React Native Screens and Safe Area Context | Native navigation and device inset support |
| Expo Vector Icons | Icons in the bottom tab bar (`npx expo install @expo/vector-icons`) |
| React Native SVG | Vector graphics such as the login screen logos (`npx expo install react-native-svg`) |
| Supabase JavaScript client | Authentication, database, storage and function access |
| AsyncStorage and React Native URL Polyfill | Supabase session persistence and URL support |

Expo selects compatible native dependency versions. Expo ImageManipulator resizes camera photos before upload. Expo Camera reads QR codes. The Edge Function calls Alibaba Cloud Model Studio over HTTPS.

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
  functions/         Server-side photo classification and QR verification
  migrations/        Versioned Supabase database schema
docs/                Project and collaboration notes
tests/               Automated tests
.github/             Pull request template
```

Empty folders contain `.gitkeep` placeholders because Git tracks files rather than empty directories.

## Environment and backend boundary

The root `.env.local` is ignored by Git. `.env.example` is the safe template teammates copy. Expo exposes `EXPO_PUBLIC_` values in the installed app, so these must never contain secrets. Use the Supabase publishable key in the app. Authentication and Row Level Security control what users can access.

Keep the AI key in Supabase Edge Function secrets. For local development, copy `supabase/functions/.env.example` to a local ignored file and pass it to `supabase functions serve` using `--env-file`.

### Connecting the screens to Supabase

| Screen data | Supabase source |
| --- | --- |
| Account and display name | Supabase Auth; `profiles` is available for editable display names. When connected, the app can create the signed-in user's row using their Auth user ID as `id`. |
| Bin directory and filters | `bins`, `bin_categories` and `waste_categories`. Store accepted waste types per bin and calculate distance using coordinates. |
| Activity history | `disposals`, ordered by `created_at` with the newest first. |
| EcoPoints balance and history | `ecopoints_balances` and `ecopoints_transactions`. Display zero when there is no balance row. |
| Rewards and redemption history | `rewards` and `reward_redemptions`. Publish a reward by setting `is_active` to true. |

Keep schema changes in `supabase/migrations/` so teammates can review them in Git. The SQL Editor is useful for exploring queries. Check the migration history before applying an existing migration to a shared project.

The QR flow records the disposal and EcoPoints credit in one transaction. The app displays the server receipt. Bin locations and reward offers can be added in Supabase's Table Editor. Gift-card redemption still needs server logic to check the balance and record the debit.

### AI and demo QR setup

1. In Alibaba Cloud Model Studio **Singapore**, look for `qwen3.8-flash` under **Free quota**. Check that your account has remaining quota and enable **Free Quota Only** for this model before testing. [Alibaba Cloud free quota guide](https://www.alibabacloud.com/help/en/model-studio/new-free-quota)
2. In Sort2Save's Edge Function secrets, set `DASHSCOPE_API_KEY` to the Singapore key and `QWEN_MODEL` to the exact model ID you confirmed. A model must support image input. The function requires an explicit choice and makes no fallback calls. Optional `QWEN_BASE_URL` selects your Singapore workspace endpoint. [Supabase function secrets](https://supabase.com/docs/guides/functions/secrets)
3. Apply the `ai_qr_disposal` migration to Sort2Save through the migration workflow, then deploy `sort-waste` with user JWT verification enabled. The migration creates four demo bins and their QR mappings. [Supabase migration workflow](https://supabase.com/docs/guides/local-development/cli-workflows#pushing-to-a-remote-project)
4. Open [the four QR cards](docs/demo-bin-cards.html) in a browser on a second device or print the page. In the app, log in, photograph one item and scan the recommended card. A correct match earns **10 EcoPoints**, once per successful attempt. A wrong card leaves the attempt open for a retry. The prototype accepts 12 analysis requests per account per hour, and unconfirmed scans expire after 15 minutes.

Try a wrong card followed by the right one, check the balance and My Activity, then try an unclear or unsupported photo. The photo is sent through Supabase to Alibaba for classification. Sort2Save stores the classification and verified disposal, while the photo remains out of Supabase Storage.

## Scaffold verification

The installed top-level dependency tree resolves, Expo can read the app configuration, and Git ignores both local environment files and `node_modules`. The original scaffold checks did not cover application behavior. For authentication, follow the phone checks in docs/AUTH_SETUP.md; a successful bundle alone does not verify live login or email delivery.

On 17 October 2026, npm audit reported 22 affected dependency entries (15 high, 7 moderate) through Expo/React Native tooling, rooted in `braces`, `node-forge` and `uuid`. A compatible `npm audit fix` was applied, but these reports remain. npm's suggested forced fix would downgrade Expo to SDK 44, so it was not applied. Recheck upstream fixes before deployment; this scaffold is not a production security sign-off.

## Official references

- [Expo SDK and version compatibility](https://docs.expo.dev/versions/latest/)
- [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/)
- [Expo environment variables](https://docs.expo.dev/guides/environment-variables/)
- [Supabase React Native authentication setup](https://supabase.com/docs/guides/auth/quickstarts/react-native)
- [React Navigation setup](https://reactnavigation.org/docs/getting-started/)
- [GitHub: about pull requests](https://docs.github.com/en/pull-requests)
