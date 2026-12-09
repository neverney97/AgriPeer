# AgriPeer

> **The Global Barn for Local Wisdom** — A mobile-first peer knowledge platform for Ghanaian farmers and agricultural specialists.

## Project Overview

AgriPeer is a cross-platform React Native (Expo) mobile application built to connect Ghanaian farmers, extension officers, agronomists, and researchers in crop-focused communities. Smallholder farmers often lack timely, localized advice for diagnosing crop diseases, managing seasonal changes, and sharing proven field practices. AgriPeer solves this by combining topic-specific communities ("Barns"), structured Q&A and troubleshooting feeds with AI-assisted post classification, and a peer-verified tutorial library ("The Almanac").

---

## Key Features

- **Authentication & Onboarding** — Email/password and Google OAuth sign-in via Supabase Auth (`expo-auth-session` + `expo-web-browser`), persistent sessions with `AsyncStorage`, route-level auth gating, animated splash screen, onboarding carousel, Ghanaian language selector, and 2-step role/crop setup.
- **Community Feed & Q&A** — Live post feed backed by Supabase with categorized post badges (`Troubleshoot`, `Tip`, `Question`, `For Sale`), verified expert badges, persistent post upvoting, and threaded answers on post detail screens.
- **AI Post Classification** — Debounced post analysis powered by a Supabase Edge Function calling Anthropic's Claude API (`claude-sonnet-4-20250514`) to automatically suggest the post category as users compose a post.
- **Barns (Farming Communities)** — Searchable, category-filterable directory of crop and farming groups with optimistic join/leave state synced to Supabase and a quick-access "Your Barns" strip on the home feed.
- **The Almanac (Farming Tutorials)** — Searchable, barn-filterable library of featured and peer-verified farming guides with an interactive step-by-step checklist and progress bar.
- **Notifications & Farmer Profiles** — Filterable notifications modal (`All`, `Replies`, `Mentions`, `Expert Answers`) with unread tracking and mark-all-read support, plus a Supabase-backed user profile displaying role, region, crops, contribution stats, and an Expert Verification application flow.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | React Native `0.88`, Expo `~58` (New Architecture & React Compiler), React `19`, TypeScript `~6` |
| **Navigation** | Expo Router `~58` (file-based & typed routes), React Navigation v7 |
| **Styling & UI** | NativeWind v4, Tailwind CSS `^3.4`, `lucide-react-native`, React Native Reanimated, Expo Haptics |
| **State Management** | React Context (`AuthProvider` / `useAuth`), local React state, `@react-native-async-storage/async-storage` |
| **Backend & Database** | Supabase (`@supabase/supabase-js`) — PostgreSQL, Supabase Auth (Email + Google OAuth), Deno Edge Functions |
| **AI Integration** | Anthropic Claude API (`@anthropic-ai/sdk` in Supabase Edge Functions) |
| **Tooling** | Yarn, Metro (`withNativeWind`), Babel, ESLint (`eslint-config-expo`) |

---

## Project Structure

```text
agripeer/
├── app/                          # Expo Router file-based navigation
│   ├── _layout.tsx               # Root stack, ThemeProvider, AuthProvider & AuthGate
│   ├── (screens)/                # Auth & onboarding stack (splash, onboarding, signup, login, select-language, profile-setup)
│   ├── (tabs)/                   # Main bottom tab navigation (home, barns, create trigger, almanac, profile)
│   ├── (modals)/                 # Modal routes (create-post, notifications)
│   └── (details)/                # Detail routes (post/[id], tutorial/[id], barn/[id], expert-verification)
├── lib/                          # Data access & auth layer
│   ├── supabase.ts               # Supabase client with AsyncStorage session persistence
│   ├── auth.tsx                  # AuthContext & useAuth hook
│   ├── google-auth.ts            # Google OAuth session handling
│   └── api.ts                    # Supabase queries/mutations & Edge Function wrappers
├── supabase/
│   ├── config.toml               # Supabase project configuration
│   └── functions/
│       └── suggest-post-type/    # Deno Edge Function calling Claude to classify posts
├── components/                   # Shared themed UI primitives (HapticTab, ThemedText, ThemedView, etc.)
├── constants/                    # Color and typography theme tokens
├── hooks/                        # Color-scheme and theme hooks
├── ios/ & android/               # Native iOS and Android projects
└── app.json                      # Expo app & plugin configuration
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/) and iOS Simulator / Android Emulator (or Expo Go)
- A [Supabase](https://supabase.com/) project and an [Anthropic API key](https://console.anthropic.com/) (for AI post classification)

### 1. Install Dependencies

```bash
git clone <your-repo-url>
cd agripeer
yarn install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root using placeholder values replaced with your own credentials:

```env
# Supabase (Mobile Client)
EXPO_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

> **Note:** Update `lib/supabase.ts` to read from `process.env.EXPO_PUBLIC_SUPABASE_URL` and `process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY` (or point it to your Supabase project), and add your `GoogleService-Info.plist` if testing Google OAuth on native builds.

For the AI post classification Edge Function, set the Anthropic secret in Supabase and deploy:

```bash
supabase secrets set ANTHROPIC_API_KEY=<your-anthropic-api-key>
supabase functions deploy suggest-post-type
```

### 3. Run the App

```bash
# Start the Expo development server
yarn start

# Or launch directly on a target platform
yarn ios
yarn android
yarn web
```

### 4. Lint

```bash
yarn lint
```

---

## Screenshots

> Add mobile screenshots inside `assets/screenshots/` and update the image paths below.

| Home Feed | Barns Directory | Create Post (AI Tagging) | The Almanac |
| :---: | :---: | :---: | :---: |
| ![Home Feed](./assets/screenshots/home.png) | ![Barns](./assets/screenshots/barns.png) | ![Create Post](./assets/screenshots/create-post.png) | ![Almanac](./assets/screenshots/almanac.png) |
