import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  Timestamp 
} from 'firebase/firestore';
import { db } from './config';
import { type FoodItem } from '../types';

// Collection name for pantry items
const PANTRY_COLLECTION = 'pantryItems';

// Add a new pantry item
export const addPantryItem = async (item: Omit<FoodItem, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, PANTRY_COLLECTION), {
      ...item,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding pantry item:', error);
    throw error;
  }
};

// Get all pantry items for a user
export const getPantryItems = async (userId?: string): Promise<FoodItem[]> => {
  try {
    let q = query(collection(db, PANTRY_COLLECTION));
    
    // If userId is provided, filter by user
    if (userId) {
      q = query(collection(db, PANTRY_COLLECTION), where('userId', '==', userId));
    }
    
    const querySnapshot = await getDocs(q);
    const items: FoodItem[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      items.push({
        id: doc.id,
        name: data.name,
        quantity: data.quantity,
        unit: data.unit,
        imageUrl: data.imageUrl,
        expiryDate: data.expiryDate,
        userId: data.userId,
        createdAt: data.createdAt?.toDate(),
        updatedAt: data.updatedAt?.toDate()
      });
    });
    
    // Sort by createdAt on the client side to avoid index requirement
    return items.sort((a, b) => {
      if (!a.createdAt || !b.createdAt) return 0;
      return b.createdAt.getTime() - a.createdAt.getTime();
    });
  } catch (error) {
    console.error('Error getting pantry items:', error);
    throw error;
  }
};

// Update a pantry item
export const updatePantryItem = async (itemId: string, updates: Partial<FoodItem>): Promise<void> => {
  try {
    const itemRef = doc(db, PANTRY_COLLECTION, itemId);
    await updateDoc(itemRef, {
      ...updates,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error updating pantry item:', error);
    throw error;
  }
};

// Delete a pantry item
export const deletePantryItem = async (itemId: string): Promise<void> => {
  try {
    const itemRef = doc(db, PANTRY_COLLECTION, itemId);
    await deleteDoc(itemRef);
  } catch (error) {
    console.error('Error deleting pantry item:', error);
    throw error;
  }
};

// Get items expiring soon (within next 7 days)
export const getExpiringItems = async (userId?: string): Promise<FoodItem[]> => {
  try {
    const items = await getPantryItems(userId);
    const now = new Date();
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    return items.filter(item => {
      if (!item.expiryDate) return false;
      const expiryDate = new Date(item.expiryDate);
      return expiryDate >= now && expiryDate <= sevenDaysFromNow;
    });
  } catch (error) {
    console.error('Error getting expiring items:', error);
    throw error;
  }
};

// Search pantry items by name
export const searchPantryItems = async (searchTerm: string, userId?: string): Promise<FoodItem[]> => {
  try {
    const items = await getPantryItems(userId);
    const lowercaseSearchTerm = searchTerm.toLowerCase();
    
    return items.filter(item => 
      item.name.toLowerCase().includes(lowercaseSearchTerm)
    );
  } catch (error) {
    console.error('Error searching pantry items:', error);
    throw error;
  }
};
