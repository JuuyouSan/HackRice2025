import { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { 
  addPantryItem, 
  getPantryItems, 
  updatePantryItem, 
  deletePantryItem,
  getExpiringItems,
  searchPantryItems 
} from '../firebase/pantryService';
import { type FoodItem } from '../types';

export const usePantryItems = () => {
  const { user, isAuthenticated } = useAuth0();
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load pantry items when component mounts or user changes
  useEffect(() => {
    if (isAuthenticated && user) {
      loadPantryItems();
    } else {
      setItems([]);
    }
  }, [isAuthenticated, user]);

  const loadPantryItems = async () => {
    if (!user?.sub) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const pantryItems = await getPantryItems(user.sub);
      setItems(pantryItems);
    } catch (err) {
      setError('Failed to load pantry items');
      console.error('Error loading pantry items:', err);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (item: Omit<FoodItem, 'id'>) => {
    if (!user?.sub) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const newItem = {
        ...item,
        userId: user.sub
      };
      
      const itemId = await addPantryItem(newItem);
      const addedItem: FoodItem = {
        ...newItem,
        id: itemId,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      setItems(prev => [addedItem, ...prev]);
    } catch (err) {
      setError('Failed to add item');
      console.error('Error adding item:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateItem = async (itemId: string, updates: Partial<FoodItem>) => {
    setLoading(true);
    setError(null);
    
    try {
      await updatePantryItem(itemId, updates);
      setItems(prev => 
        prev.map(item => 
          item.id === itemId 
            ? { ...item, ...updates, updatedAt: new Date() }
            : item
        )
      );
    } catch (err) {
      setError('Failed to update item');
      console.error('Error updating item:', err);
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (itemId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await deletePantryItem(itemId);
      setItems(prev => prev.filter(item => item.id !== itemId));
    } catch (err) {
      setError('Failed to delete item');
      console.error('Error deleting item:', err);
    } finally {
      setLoading(false);
    }
  };

  const getExpiring = async () => {
    if (!user?.sub) return [];
    
    try {
      return await getExpiringItems(user.sub);
    } catch (err) {
      setError('Failed to get expiring items');
      console.error('Error getting expiring items:', err);
      return [];
    }
  };

  const searchItems = async (searchTerm: string) => {
    if (!user?.sub) return [];
    
    try {
      return await searchPantryItems(searchTerm, user.sub);
    } catch (err) {
      setError('Failed to search items');
      console.error('Error searching items:', err);
      return [];
    }
  };

  return {
    items,
    loading,
    error,
    addItem,
    updateItem,
    removeItem,
    getExpiring,
    searchItems,
    refreshItems: loadPantryItems
  };
};
