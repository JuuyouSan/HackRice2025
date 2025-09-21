import { auth } from './config';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';

// Initialize Firebase Auth to work with Firestore security rules
export const initializeFirebaseAuth = async (): Promise<User | null> => {
  return new Promise((resolve, reject) => {
    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe(); // Stop listening after first change
      
      if (user) {
        console.log('✅ Firebase Auth user:', user.uid);
        resolve(user);
      } else {
        // If no user, sign in anonymously to satisfy Firestore rules
        try {
          console.log('🔐 Signing in anonymously to Firebase...');
          const result = await signInAnonymously(auth);
          console.log('✅ Firebase anonymous auth successful:', result.user.uid);
          resolve(result.user);
        } catch (error) {
          console.error('❌ Firebase anonymous auth failed:', error);
          reject(error);
        }
      }
    });
  });
};

// Get current Firebase user
export const getCurrentFirebaseUser = (): User | null => {
  return auth.currentUser;
};

// Check if Firebase Auth is ready
export const isFirebaseAuthReady = (): boolean => {
  return auth.currentUser !== null;
};
