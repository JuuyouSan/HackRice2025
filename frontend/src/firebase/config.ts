// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBzdvtDUvWnd8ZttgXbkchXdGMubFTgq90",
  authDomain: "pantry-pal-f56a2.firebaseapp.com",
  projectId: "pantry-pal-f56a2",
  storageBucket: "pantry-pal-f56a2.firebasestorage.app",
  messagingSenderId: "235604732983",
  appId: "1:235604732983:web:f523e14d213208302e23b2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;
