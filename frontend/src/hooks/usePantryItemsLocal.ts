import { useState, useEffect, useCallback } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { type FoodItem } from '../types';

const LOCAL_STORAGE_KEY = 'pantryItems';

export const usePantryItemsLocal = () => {
  const { user, isAuthenticated } = useAuth0();
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load items from local storage on initial render
  useEffect(() => {
    if (!isAuthenticated || !user?.sub) {
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const storageKey = `${LOCAL_STORAGE_KEY}-${user.sub}`;
      console.log('Loading items for user:', user.sub, 'with key:', storageKey);
      const storedItems = localStorage.getItem(storageKey);
      if (storedItems) {
        const parsedItems = JSON.parse(storedItems);
        console.log('Loaded items from localStorage:', parsedItems);
        setItems(parsedItems);
      } else {
        console.log('No stored items found for user:', user.sub);
        setItems([]);
      }
    } catch (err) {
      console.error("Failed to load pantry items from local storage:", err);
      setError("Failed to load pantry items.");
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user?.sub]);

  // Save items to local storage whenever they change
  useEffect(() => {
    if (isAuthenticated && user?.sub && items.length >= 0) {
      const storageKey = `${LOCAL_STORAGE_KEY}-${user.sub}`;
      console.log('Saving items to localStorage:', items, 'with key:', storageKey);
      localStorage.setItem(storageKey, JSON.stringify(items));
    }
  }, [items, isAuthenticated, user?.sub]);

  const addItem = useCallback(async (item: Omit<FoodItem, 'id'>) => {
    if (!isAuthenticated || !user?.sub) {
      setError("User not authenticated.");
      return;
    }
    try {
      const newItem: FoodItem = {
        ...item,
        id: Date.now().toString(), // Simple unique ID for local storage
        userId: user.sub,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      console.log('Adding new item:', newItem);
      setItems((prevItems) => {
        const updatedItems = [...prevItems, newItem];
        console.log('Updated items array:', updatedItems);
        return updatedItems;
      });
    } catch (err) {
      console.error("Failed to add item to local storage:", err);
      setError("Failed to add item.");
    }
  }, [isAuthenticated, user?.sub]);

  const updateItem = useCallback(async (item: FoodItem) => {
    if (!isAuthenticated || !user?.sub || item.userId !== user.sub) {
      setError("Unauthorized to update this item.");
      return;
    }
    try {
      setItems((prevItems) => prevItems.map((i) => (i.id === item.id ? { ...item, updatedAt: new Date() } : i)));
    } catch (err) {
      console.error("Failed to update item in local storage:", err);
      setError("Failed to update item.");
    }
  }, [isAuthenticated, user?.sub]);

  const removeItem = useCallback(async (itemId: string) => {
    if (!isAuthenticated || !user?.sub) {
      setError("User not authenticated.");
      return;
    }
    try {
      setItems((prevItems) => prevItems.filter((i) => i.id !== itemId));
    } catch (err) {
      console.error("Failed to delete item from local storage:", err);
      setError("Failed to delete item.");
    }
  }, [isAuthenticated, user?.sub]);

  // This is a placeholder for fetchItems, as local storage items are loaded on mount
  const fetchItems = useCallback(() => {
    // Items are already loaded via useEffect on mount
    // This function can be expanded if there's a need to re-fetch from local storage explicitly
  }, []);

  return { items, loading, error, addItem, updateItem, removeItem, fetchItems };
};