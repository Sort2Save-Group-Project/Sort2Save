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