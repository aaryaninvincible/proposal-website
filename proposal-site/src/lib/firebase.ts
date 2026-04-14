// Firebase configuration
// Replace with your actual Firebase project credentials in .env.local
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBrR9JNxy-y8-6HJZCpkHNM-4bbevcWyDE",
  authDomain: "proposal-site-a3d05.firebaseapp.com",
  projectId: "proposal-site-a3d05",
  storageBucket: "proposal-site-a3d05.firebasestorage.app",
  messagingSenderId: "243759471874",
  appId: "1:243759471874:web:d9f3e7a53b90e81a57761b",
  measurementId: "G-N907KGVF8L"
};

// Initialize Firebase (avoid duplicate initialization in Next.js)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
export default app;
