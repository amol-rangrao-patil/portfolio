# Firebase admin foundation

This repository change adds Firestore security rules for the portfolio admin feature.

## Admin identity

The only permitted writer is the verified Google account:

- amolemail10@gmail.com

The rules intentionally do not grant write access based only on a client-side UI check. Firestore evaluates the authenticated, verified email claim.

## Collections

- `portfolioContent/**`: public read; admin-only writes.
- `siteSettings/**`: public read; admin-only writes.
- All other documents: denied by default.

## Firebase Console setup

1. Open Firebase Console and select project `gen-lang-client-0733340574`.
2. Open Firestore Database → Rules.
3. Review and publish the rules in `firestore.rules`.
4. Confirm Google sign-in is enabled in Authentication.
5. Keep the authorised domain `amolrangraopatil.vercel.app`.

## Important implementation notes

- Firebase Web API configuration belongs in Vite environment variables (for example `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, and `VITE_FIREBASE_APP_ID`).
- Never commit service-account JSON, private keys, passwords, or OAuth client secrets.
- The copyright-only login trigger, OAuth flow, admin content editor, and visitor dashboard selector are not implemented by this foundation commit.
- Validate the build and exercise Firestore rules in the Firebase Emulator before enabling admin editing in production.
