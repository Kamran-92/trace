import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Every developer creates their own .env.local (git-ignored) from
// .env.local.example with the shared Firebase project (trace-b7c23) web
// config. Values are never committed to Git.
const requiredConfig = {
  NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const missing = Object.entries(requiredConfig)
  .filter(([, value]) => !value || !String(value).trim())
  .map(([name]) => name);

if (missing.length > 0) {
  throw new Error(
    `Firebase is not configured in this environment. Missing: ${missing.join(", ")}. ` +
      "Create .env.local from .env.local.example (Windows PowerShell: Copy-Item .env.local.example .env.local), " +
      "add all seven NEXT_PUBLIC_FIREBASE_* values for Firebase project trace-b7c23 " +
      "(Firebase Console → Project settings → Your apps → Web app), then restart the app."
  );
}

const firebaseConfig = {
  apiKey: requiredConfig.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: requiredConfig.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: requiredConfig.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: requiredConfig.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: requiredConfig.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: requiredConfig.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: requiredConfig.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
