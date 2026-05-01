// Firebase configuration
// Get these values from: Firebase Console > Project Settings > General > Your apps

import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY || "demo-api-key",
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN || "demo-project.firebaseapp.com",
  projectId: process.env.VITE_FIREBASE_PROJECT_ID || "demo-project",
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET || "demo-project.appspot.com",
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: process.env.VITE_FIREBASE_APP_ID || "demo-app-id"
};

// Check if we have real Firebase config or demo config
const isDemoConfig = firebaseConfig.apiKey === "demo-api-key";

// Initialize Firebase only if we have real config
let app;
if (!isDemoConfig) {
  app = initializeApp(firebaseConfig);
} else {
  // For demo purposes, we'll use mock auth
  console.warn('Using demo Firebase configuration. Social login will not work.');
  app = { name: 'demo-app' };
}

// Initialize Firebase Authentication and get a reference to the service
export const auth = isDemoConfig ? null : getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = isDemoConfig ? null : getFirestore(app);

// Configure OAuth providers (only if we have real Firebase)
export const googleProvider = isDemoConfig ? null : new GoogleAuthProvider();
export const githubProvider = isDemoConfig ? null : new GithubAuthProvider();

if (googleProvider) {
  googleProvider.setCustomParameters({
    prompt: 'select_account'
  });
}

if (githubProvider) {
  githubProvider.setCustomParameters({
    prompt: 'consent'
  });
}

export default app;
