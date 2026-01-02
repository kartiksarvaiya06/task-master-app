
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCNNdMUiwzxPAkpEC3BmaSMuxRobIsaso0",
  authDomain: "web-app-f5962.firebaseapp.com",
  projectId: "web-app-f5962",
  storageBucket: "web-app-f5962.firebasestorage.app",
  messagingSenderId: "890765435840",
  appId: "1:890765435840:web:c01c396eafaf3247289e25"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
