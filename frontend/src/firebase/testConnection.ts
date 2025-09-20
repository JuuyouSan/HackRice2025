import { db } from './config';
import { collection, addDoc, getDocs } from 'firebase/firestore';

// Test Firebase connection
export const testFirebaseConnection = async () => {
  try {
    console.log('Testing Firebase connection...');
    
    // Try to read from a test collection
    const testCollection = collection(db, 'test');
    const snapshot = await getDocs(testCollection);
    console.log('✅ Firebase connection successful!');
    console.log('Test collection documents:', snapshot.size);
    
    return true;
  } catch (error) {
    console.error('❌ Firebase connection failed:', error);
    return false;
  }
};

// Test adding a document
export const testAddDocument = async () => {
  try {
    console.log('Testing document creation...');
    
    const testCollection = collection(db, 'test');
    const docRef = await addDoc(testCollection, {
      message: 'Hello Firebase!',
      timestamp: new Date(),
      test: true
    });
    
    console.log('✅ Document created successfully with ID:', docRef.id);
    return true;
  } catch (error) {
    console.error('❌ Document creation failed:', error);
    return false;
  }
};
