# AGENTS.md

Focasaurus is an **Expo React Native** flashcard app. The runnable product lives in `mobile/`. See `README.md` for the standard commands and `prd.md` for product details.

## Cursor Cloud specific instructions

- **Primary dev flow can't be used here.** `npm start` (from repo root) runs Expo in Expo Go + LAN mode and expects a phone/simulator on the same Wi-Fi — that is not available in a headless cloud VM.
- **Run/preview the app with Expo Web instead:** `cd mobile && npx expo start --web --port 8081`, then open `http://localhost:8081`. The web target (`npm run web` / the `web` script) requires `react-dom`, `react-native-web`, and `@expo/metro-runtime`, which are listed in `mobile/package.json` and installed by `npm install --prefix mobile`.
- **Guest mode needs no secrets.** The app runs local-only (AsyncStorage) without any Supabase env vars; core flashcard flows (create stack, add cards, study) work offline. Sign-in/cloud sync requires `mobile/.env` (copy from `mobile/.env.example`) plus Supabase + Google OAuth config.
- **NHK Easy News reading** needs the local proxy on port `3847` (`cd mobile && node scripts/nhk-proxy.mjs`). `npm start` auto-starts it, but `npx expo start --web` does NOT, so start it manually if testing NHK reading. It is not needed for core flashcards.
- **No lint/test scripts are defined** in `mobile/package.json`. `cd mobile && npx tsc --noEmit` runs a typecheck but currently reports pre-existing type errors (not caused by setup); there is no CI/test suite in the repo.
- **Supabase** CLI workflow (project ref, migrations, edge functions) is documented in `.cursor/rules/supabase.mdc`.
