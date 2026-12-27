# Guides for Life

Share practical advice and lessons with others. Guides are public and stored in
Cloud Firestore, so they remain available to visitors on other devices. The
latest 50 guides appear on the home page.

## Set up cloud storage

1. Create a [Firebase project](https://console.firebase.google.com/) and add a
   web app. Copy its web configuration into `src/firebase-config.js`. These
   client configuration values identify the project; they are not a substitute
   for database security rules.
2. Create a Cloud Firestore database in the Firebase console. Deploy
   `firestore.rules` using the Firebase CLI (`firebase deploy --only firestore:rules
   --project YOUR_PROJECT_ID`), or paste the rules into the Firestore rules
   editor and publish them.
3. Serve this directory over HTTP, for example with `python3 -m http.server 8000`,
   and open `http://localhost:8000`. For public hosting, deploy with
   `firebase deploy --only hosting --project YOUR_PROJECT_ID`.

The rules allow anyone to read and create guides; visitors cannot edit or delete
them. Do not post private information. This open community setup does not
include moderation or spam prevention; consider those before a public launch.
Firestore usage is subject to Firebase quotas and pricing.

## Tests

Run `npm test` with Node.js to check guide validation.
