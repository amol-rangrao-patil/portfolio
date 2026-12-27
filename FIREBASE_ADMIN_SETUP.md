# Firebase admin setup

The admin panel is opened only by clicking the existing copyright text in the site footer. It uses Google sign-in and accepts only the verified account `amolemail10@gmail.com`.

## Required deployment configuration

In Vercel → Project Settings → Environment Variables, add the six `VITE_FIREBASE_*` values shown in `.env.example`. Get the exact values from Firebase Console → Project settings → Your apps. Redeploy after adding them.

In Firebase Authentication, enable the Google provider and confirm `amolrangraopatil.vercel.app` is an authorised domain.

## Firestore security

Publish the rules in `firestore.rules`. They allow public reads of the portfolio content/settings collections and restrict writes to the verified owner email. All other collections are denied.

## Admin content records

The new owner panel can create, edit, and delete documents in `portfolioContent`. These are securely stored in Firestore. The current portfolio sections still use the existing source constants, so these records are not yet automatically rendered into the public sections.

## Dashboard visualizations

The requested 23 visualization formats still need to be wired to the existing chart data and visitor-facing selector. No chart type, metric, or existing dashboard content has been changed by this commit.

Never commit service-account JSON, private keys, passwords, or OAuth client secrets. The Firebase web config is intended for client apps; Firestore rules provide the access boundary.

## Deploy Firestore rules with the Firebase CLI

The rules file is versioned in this repository and referenced by `firebase.json`. After authenticating the Firebase CLI with the project owner account, run:

```bash
npx firebase-tools login
npx firebase-tools deploy --only firestore:rules --project gen-lang-client-0733340574
```

Alternatively, copy `firestore.rules` into Firebase Console → Firestore Database → Rules and publish it there.
