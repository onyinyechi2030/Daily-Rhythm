# Setting up Daily Rhythm

Easiest on a computer. Set aside about 20 minutes.

To try the app first, do Part 1 only. It works right away and saves on that one device.

## Part 1: Put it on GitHub

1. Create a new repository, for example `daily-rhythm`.
2. Upload these five files to the top level, not inside a folder: `index.html`, `firebase-config.js`, `manifest.json`, `sw.js`, `icon.png`.
3. Go to **Settings > Pages**. Choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or two your app opens at `https://YOUR-USERNAME.github.io/daily-rhythm/`.

**Privacy:** on a free GitHub account, Pages needs a public repository. Your starting schedule (activities and times) is written into `index.html`, so someone who found the repository could read it. What you enter in the app is never sent to GitHub.

## Part 2: Turn on sync with Firebase

1. In the Firebase console, **create a new project** for this app. Reusing another app's project means merging the rules in step 5 with the rules already there, and a mistake could lock that app out.
2. **Authentication:** turn on **Google** as a sign-in method.
3. **Authentication > Settings > Authorized domains:** add `YOUR-USERNAME.github.io`.
4. **Firestore Database:** create a database in **production mode**.
5. Open the database's **Rules** tab, replace what's there with this, and publish:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/planner/{document} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

These rules let you read only your own planner, and keep everyone else out.

6. In **Project settings > General > Your apps**, add a **Web app**. Copy only the block that starts `const firebaseConfig = {` and ends `};`.
7. On GitHub, open `firebase-config.js`, click the pencil, replace the block there with yours, and commit. These values are meant to be visible in a web app. The rules above are what protect your data.

## Part 3: Phone and computer

1. Open the app's address on the device you've already used, if any. Go to **Routine > Sync > Sign in with Google**. Under Sync it should say "Synced."
2. Do the same on your other device, with the same Google account.
3. On your phone, use the browser's menu to add it to your Home Screen.

## If something goes wrong

| What you see | What to do |
|---|---|
| "Saved on this device only" | `firebase-config.js` is still blank or was pasted incompletely |
| Message about authorized domains | Repeat Part 2, step 3 |
| "Sync is blocked" | Repeat Part 2, step 5, and make sure you clicked Publish |

## Updating later

Replace only `index.html` (or whichever file changed). Leave `firebase-config.js` alone so your sync settings stay in place.
