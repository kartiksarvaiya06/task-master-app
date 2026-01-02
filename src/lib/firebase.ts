
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// =================================================================
// TODO: Replace the object below with your own Firebase configuration
// from your Firebase project console.
//
// How to get it:
// 1. Go to the Firebase console: https://console.firebase.google.com/
// 2. Select your project.
// 3. Go to Project settings (the ⚙️ icon).
// 4. In the "Your apps" card, select your web app.
// 5. Under "SDK setup and configuration", select "Config".
// 6. Copy the `firebaseConfig` object and paste it here.
// =================================================================
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
