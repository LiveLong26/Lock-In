# RepForge — iPhone workout tracker

This project includes the RepForge dark-mode workout tracker, exercise library, workout plans, workout logging, progress history, email sign-up/login, and private per-account cloud sync through Supabase.

## First-time setup

1. Open this folder in VS Code.
2. Open Supabase and select your **Gym** project.
3. Open **SQL Editor** → **New query**.
4. Open `supabase/schema.sql` from this project, copy all of it, paste it into the SQL Editor, and click **Run**. This creates a private row for each account with Row Level Security enabled.
5. The `.env` file is already filled with the Project URL and Publishable key you provided. Do not replace these with a Secret/service-role key.
6. In Supabase, open **Authentication → Providers → Email** and make sure Email sign-in is enabled. Keep email confirmation enabled for real use. If confirmation is enabled, each new user must click the confirmation link before logging in.
7. In VS Code Terminal run:

```bash
npm install
npx expo start -c
```

8. Open Expo Go on your iPhone and scan the QR code.
9. Create your account in RepForge. Your friend should install/open the app on their own iPhone and create a separate account with their own email and password.

## How account data works

- Each account has its own plans and workout history in Supabase.
- Row Level Security ensures one account cannot read or change another account's saved workout data.
- A device copy is also kept locally for convenience.
- If a signed-in account has no cloud record yet, its existing local data is copied up on first sign-in.
- Signing out and signing into another account loads that account's own data.

## Important

The Supabase Publishable key is intended for client apps; never use a Secret or service-role key in this app. Keep `.env` private and do not commit it to a public GitHub repository. Before public release, add account deletion, privacy/support pages, production error handling, and test with multiple accounts on separate devices. This is a development build run through Expo Go, not an App Store/TestFlight release yet.
