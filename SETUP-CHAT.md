# Switching on HUBBUNA Chat (about 15 minutes, one time)

Chat needs a small free online service so messages can travel between your two phones. We use **Firebase** (by Google). Its free plan is far more than two people will ever use. Messages are locked inside the app with your **secret phrase** before they leave the phone.

## 1. Create the project
1. Go to https://console.firebase.google.com and sign in with a Google account.
2. **Create a project** → name it `hubbuna` → turn Google Analytics **off** → Create.

## 2. Create the two accounts
1. Left menu: **Build → Authentication → Get started**.
2. **Sign-in method** tab → **Email/Password** → switch **Enable** on → Save.
3. **Users** tab → **Add user** twice:
   - Habiby's email + a password
   - Habibaty's email + a password
   The emails do not have to be real (for example `habiby@hubbuna.app`), but write them down exactly, and you cannot reset a password by email if the address is not real.

## 3. Create the database
1. **Build → Firestore Database → Create database**.
2. Choose a location close to Nigeria (for example `europe-west`), then **Start in production mode** → Create.

## 4. Lock it to the two of you
1. In Firestore open the **Rules** tab.
2. Delete everything and paste the contents of `firestore.rules` from this folder.
3. Replace `HABIBY-EMAIL@example.com` and `HABIBATY-EMAIL@example.com` with the two emails from step 2 (keep the quotes).
4. Click **Publish**. Now nobody else can read or write anything.

## 5. Connect the app
1. Click the gear ⚙ → **Project settings** → scroll to **Your apps** → click the web icon **`</>`** → name it `hubbuna-web` → Register app.
2. Copy the `firebaseConfig` values it shows.
3. Open `firebase-config.js` in this folder, delete the line `window.HB_FIREBASE=null;` and paste the settings like this:

```js
window.HB_FIREBASE={
  apiKey:"...",
  authDomain:"...",
  projectId:"...",
  storageBucket:"...",
  messagingSenderId:"...",
  appId:"..."
};
```
4. Upload all the files to GitHub as usual.

## 6. First sign-in (on both phones)
1. Open HUBBUNA → **Chat**.
2. Choose who you are (Habiby or Habibaty), enter your email and password.
3. Type **the same secret phrase on both phones** (at least 6 characters). If the two phrases differ, messages show "Can't open this message".
4. Add the app to the home screen. In the chat menu (⋮) tap **Turn on notifications**.

## Good to know
- Messages use mobile data or Wi-Fi. Chat history can still be read offline; messages written offline are sent when the phone is online again.
- Photos are shrunk and voice notes are limited to 90 seconds so they stay small.
- Notifications arrive while the app is open or running in the background. Fully reliable notifications when the app is closed need a small server and are part of the later (Android app) step.
- If you forget the secret phrase, old messages cannot be opened. Write it down somewhere safe.
- The PIN lock in Settings also protects the Chat page.
