# Sort2Save

## Installing and running the product from scratch

**You need:** Node.js 24 and npm, Git, and the Expo Go app on a phone that supports **Expo SDK 58**. The phone and the computer must be on the same Wi-Fi network.

1. Clone the repository and open the project folder:

   ```sh
   git clone https://github.com/Sort2Save-Group-Project/Sort2Save.git
   cd Sort2Save
   ```

2. Install the exact locked packages:

   ```sh
   npm ci
   ```

3. Create the local settings file and fill in the two public values from the "System details" section below. Never put a secret key in this file:

   ```sh
   cp .env.example .env.local          # macOS or Linux
   Copy-Item .env.example .env.local   # Windows PowerShell
   ```

4. Start the app and scan the QR code with Expo Go:

   ```sh
   npx expo start -c
   ```

   If the QR code will not connect (for example on university Wi-Fi), use `npx expo start --tunnel -c`.

**Re-creating the backend (optional).** The app already works against the hosted Supabase project in "System details", so this is only needed to build a separate copy. Use your **own** new Supabase project. Do not run these commands against the team's hosted project, because `db push` changes the database it is linked to.

Install the [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started), then from the project folder:

```sh
supabase login
supabase link --project-ref <your-project-ref>
supabase db push
supabase secrets set DASHSCOPE_API_KEY=<your-model-studio-key> QWEN_MODEL=<exact-model-id>
supabase functions deploy sort-waste
```

`db push` applies the schema in `supabase/migrations/`, including the demo bins. The AI key and model are stored only as function secrets and are never put in the app or in this repository. The model must support image input. If either secret is missing, photo analysis replies "Photo analysis is not configured yet."

`db push` applies the versioned schema in `supabase/migrations/`, including the four demo bins. The AI key is stored only as a function secret and is never put in the app.

## System details

| Item | Value |
| --- | --- |
| Expo SDK | 58 (Expo Go) |
| Node.js | 24 |
| Backend | Supabase project "Sort2Save" (region eu-west-1) |
| Supabase URL | `[https://zgxpkcpzrbmlyxxdbmbf.supabase.co]` |
| Supabase publishable key | `[sb_publishable_...]` (public by design) |
| Demo account (email) | `[demo account email]` |
| Demo account (password) | `[demo account password]` |

The demo account exists only for marking and contains no real personal data. The Supabase dashboard login, the AI key and any secret or service-role key are deliberately not in this file.

**To see the full flow:** log in with the demo account, then open [the four QR cards](docs/demo-bin-cards.html) on a second device or print them. Photograph an item, scan the recommended card, and a correct match earns 10 EcoPoints once per attempt. Check the balance and My Activity afterwards.

**Known limits:** QR cards simulate bins, so a scan does not prove physical disposal. NFC and wallet passes need a development build and are not part of the working prototype. Reward redemption is not yet connected.

## Repository and who did what

The project is at **https://github.com/Sort2Save-Group-Project/Sort2Save**. The commit history and the pull requests show each person's contribution. To see it in the terminal:

```sh
git log --format="%h %an %ad %s" --date=short
git shortlog -sn
```

[Add: access has been given to the supervisor and markers.]

## 1. Design overview

Sort2Save is a proposed smart underground waste management and reward system. The mobile application is designed to help users identify waste, locate nearby smart stations, dispose of waste correctly and earn EcoPoints that can be redeemed for rewards.

The design prioritises simple navigation, clear instructions, consistent visual feedback and positive reinforcement. The mobile interface complements the physical station rather than duplicating its touchscreen controls.

## 2. Agile design approach

The design adopts an iterative Agile approach, allowing interface requirements and interactions to be refined as the wider project develops. The design work is divided into manageable increments, with opportunities to review the prototype, identify usability issues and refine subsequent designs.

| Design increment | Focus | Design outcome |
| --- | --- | --- |
| 1 | Requirements and user journey | Core tasks and navigation structure |
| 2 | Initial layouts and wireframes | Screen hierarchy and interaction concepts |
| 3 | High-fidelity UI | Consistent branding, components and navigation |
| 4 | Hardware integration | NFC verification and physical kiosk instructions |
| 5 | Disposal feedback | Successful and incorrect disposal states |
| 6 | Rewards and guidance | Reward browsing, activity history and How It Works |

These increments describe the design workflow, rather than a verified record of dated sprints. Formal sprint reviews, user testing results and feedback records should be documented separately where evidence is available.

## 3. User flow and information architecture

The primary navigation consists of **Home, Map, Scan, Rewards and Profile**. Supporting screens include My Card, My Activity and How It Works.

```mermaid
flowchart TD
    A([Open app]) --> B[Welcome]
    B --> C{Existing account?}
    C -->|Yes| D[Log in]
    C -->|No| E[Sign up]
    D --> F[Home]
    E --> F
    F --> G[Scan waste item]
    G --> H[Category recommendation]
    H --> I[Find smart bin]
    F --> I
    I --> J[Select station and directions]
    J --> K[NFC verification / My Card]
    K --> L{Verified?}
    L -->|No| M[Verification failed]
    M --> K
    L -->|Yes| N[Follow kiosk instructions]
    N --> O[Select category on physical kiosk]
    O --> P[Deposit waste]
    P --> Q{Correct disposal verified?}
    Q -->|Yes| R[Success: earn EcoPoints]
    Q -->|No| S[Incorrect disposal: zero points]
    R --> T[My Activity]
    S --> T
    T --> F
    F --> U[Rewards]
    U --> V[Reward details]
    V --> W{Enough points?}
    W -->|No| U
    W -->|Yes| X[Confirm redemption]
    X --> Y[Voucher for café redemption]
    Y --> F
    F --> Z[Profile / How It Works]
```

The reward confirmation, voucher and insufficient-points branches are not shown in the supplied screenshots and represent proposed supporting interactions and should be aligned with the final prototype.


## 4. HCI and visual design principles

| Principle | Application in Sort2Save |
| --- | --- |
| Consistency | Repeated navigation, icons, colours and reusable interface components. |
| Visibility of system status | Clear NFC verification, disposal and reward feedback. |
| Error prevention | Waste category recommendations and step-by-step kiosk instructions. |
| Error recovery | Retry options and corrective guidance after unsuccessful interactions. |
| Recognition rather than recall | Familiar icons, labelled navigation and visible quick actions. |
| Accessibility | Readable typography, descriptive labels and status indicators that do not rely solely on colour. |
| Positive reinforcement | EcoPoints encourage responsible disposal behaviour. |

The proposed visual identity uses green, white and dark navy, with consistent waste category colours: green for Food Waste, blue for Recycling, yellow for Paper/Card and dark grey for General Waste. Accessibility compliance has not been independently verified.

## 5. Wireframes and design development

Initial layouts establish the information hierarchy and navigation before high-fidelity design. The final interface concepts develop these layouts into a consistent mobile experience.

Initial wireframe exports were not included in the supplied screenshot archive.

## 6. High-fidelity mobile UI

The following screen groups describe the final design scope. The following 21 supplied design screenshots illustrate the mobile UI. Values, rewards and station details shown are illustrative.

### 6.1 Authentication and home

Splash, welcome, login and registration screens introduce the application and provide account access. The home screen presents the EcoPoints balance and quick access to essential tasks.

<p align="center">
  <img src="assets/design/splash.png" width="220" alt="Splash">
  <img src="assets/design/welcome.png" width="220" alt="Welcome">
  <img src="assets/design/login.png" width="220" alt="Login">
</p>

<p align="center">
  <img src="assets/design/signup.png" width="220" alt="Signup">
  <img src="assets/design/home.png" width="220" alt="Home">
</p>

### 6.2 Waste identification and station location

Users scan a waste item to receive a proposed AI-based category recommendation. The map helps users locate a nearby smart station and obtain directions.

<p align="center">
  <img src="assets/design/scan.png" width="220" alt="Scan">
  <img src="assets/design/scan-result.png" width="220" alt="Scan Result">
  <img src="assets/design/nearest-bin.png" width="220" alt="Nearest Bin">
</p>

<p align="center">
  <img src="assets/design/map.png" width="220" alt="Map">
</p>

### 6.3 NFC verification and disposal guidance

My Card provides access to the user's digital identification credential, with proposed Apple Wallet and Google Wallet options. The failed verification screen offers retry, QR fallback and support. NFC verification connects the user's account to a station session. Following successful verification, the application instructs users to select the waste category on the physical kiosk touchscreen.

<p align="center">
  <img src="assets/design/my-card.png" width="220" alt="My Card">
  <img src="assets/design/nfc-verification.png" width="220" alt="Nfc Verification">
  <img src="assets/design/nfc-success.png" width="220" alt="Nfc Success">
</p>

<p align="center">
  <img src="assets/design/nfc-failure.png" width="220" alt="Nfc Failure">
  <img src="assets/design/disposal-instructions.png" width="220" alt="Disposal Instructions">
</p>

### 6.4 Disposal feedback and activity

Correct disposal generates a success notification and EcoPoints (the supplied success screen illustrates +30 EcoPoints). Incorrect disposal generates corrective feedback and zero points. My Activity provides a record of disposal and reward activity.

<p align="center">
  <img src="assets/design/disposal-success.png" width="220" alt="Disposal Success">
  <img src="assets/design/incorrect-disposal.png" width="220" alt="Incorrect Disposal">
  <img src="assets/design/my-activity.png" width="220" alt="My Activity">
</p>

### 6.5 Rewards, profile and guidance

The Rewards interface allows users to browse proposed reward options and view redemption requirements. Profile supports account management, while How It Works explains the disposal process.

<p align="center">
  <img src="assets/design/rewards.png" width="220" alt="Rewards">
  <img src="assets/design/reward-details.png" width="220" alt="Reward Details">
  <img src="assets/design/profile.png" width="220" alt="Profile">
</p>

<p align="center">
  <img src="assets/design/how-it-works.png" width="220" alt="How It Works">
</p>

## 7. Integration with the smart waste station

The mobile design supports the proposed end-to-end interaction between the user, station controller and central system:

1. The user identifies a waste item and locates a station.
2. NFC verification associates the disposal session with the user's account.
3. The user selects a category on the physical kiosk, opening the corresponding lid.
4. The proposed camera-based classification checks the waste category, while a load cell measures weight.
5. The system communicates the disposal outcome to the mobile application and updates EcoPoints where appropriate.
6. The proposed council dashboard receives station status and fill-level information for monitoring and collection planning.

## 8. Design tools and deliverables

- **Figma:** wireframes, high-fidelity interfaces, reusable components and prototype navigation.
- **User flowchart:** documentation of screen transitions, decisions and alternative outcomes.
- **3D hardware concept demonstration:** supporting visual explanation of the proposed station mechanisms and mobile interaction.

### Figma prototype

View Sort2Save mobile prototype : https://www.figma.com/design/PS5MRwLp5QPZcmMDRCH4P8/Food-Waste-Management?node-id=435-639&t=TYM7L6F2G3UWgJKf-1

## 9. Prototype scope and limitations

The design demonstrates the proposed user experience. AI classification, NFC authentication, hardware communication, sensor readings and reward transactions should be treated as simulated unless independently implemented and tested. Café vouchers are illustrative reward concepts and do not represent confirmed commercial partnerships. Further usability evaluation, accessibility testing and hardware integration validation are required before operational deployment.

