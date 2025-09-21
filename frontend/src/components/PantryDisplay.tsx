import React, { useState } from 'react';
import { type FoodItem } from '../types';
import AddItemModal from './AddItemModal';
import EditItemModal from './EditItemModal';
import ConfirmationModal from './ConfirmationModal';
import './PantryDisplay.css';

interface PantryDisplayProps {
  items: FoodItem[];
  onAddItem?: (item: Omit<FoodItem, 'id'>) => void;
  onRemoveItem?: (itemId: string) => void;
  onUpdateItem?: (itemId: string, updates: Partial<FoodItem>) => void;
  loading?: boolean;
  error?: string | null;
}

const PantryDisplay: React.FC<PantryDisplayProps> = ({ items, onAddItem, onRemoveItem, onUpdateItem, loading, error }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [itemToEdit, setItemToEdit] = useState<FoodItem | null>(null);

  const handleAddItem = (item: Omit<FoodItem, 'id'>) => {
    onAddItem?.(item);
  };

  const handleAddItemClick = () => {
    setIsModalOpen(true);
  };

  const handleDeleteItem = (itemId: string) => {
    setItemToDelete(itemId);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      onRemoveItem?.(itemToDelete);
    }
    setIsConfirmOpen(false);
    setItemToDelete(null);
  };

  const handleCancelDelete = () => {
    setIsConfirmOpen(false);
    setItemToDelete(null);
  };

  const handleEditItem = (item: FoodItem) => {
    setItemToEdit(item);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = (itemId: string, updates: Partial<FoodItem>) => {
    onUpdateItem?.(itemId, updates);
    setIsEditModalOpen(false);
    setItemToEdit(null);
  };

  const handleCancelEdit = () => {
    setIsEditModalOpen(false);
    setItemToEdit(null);
  };

  if (loading) {
    return (
      <div className="pantry-display">
        <div className="pantry-header">
          <h2 className="pantry-title">What will we have today?</h2>
          <button className="add-item-btn" onClick={handleAddItemClick}>
            Add Item
          </button>
        </div>
        <div className="pantry-list">
          <div className="loading-message">Loading pantry items...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pantry-display">
        <div className="pantry-header">
          <h2 className="pantry-title">What will we have today?</h2>
          <button className="add-item-btn" onClick={handleAddItemClick}>
            Add Item
          </button>
        </div>
        <div className="pantry-list">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="pantry-display">
      <div className="pantry-header">
        <h2 className="pantry-title">What will we have today?</h2>
        <button className="add-item-btn" onClick={handleAddItemClick}>
          Add Item
        </button>
      </div>
      <div className="pantry-list">
        {items.length === 0 ? (
          <div className="empty-pantry-message">
            No items in your pantry yet. Click 'Add Item' to get started!
          </div>
        ) : (
          <div className="items-list">
            {items.map(item => (
              <div key={item.id} className="pantry-item">
                <img src={item.imageUrl} alt={item.name} className="item-image" />
                <div className="item-details">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-quantity">{item.quantity} {item.unit}</p>
                </div>
                <div className="item-actions">
                  <button 
                    className="edit-btn"
                    onClick={() => handleEditItem(item)}
                    title="Edit item"
                  >
                    ✏️
                  </button>
                  <button 
                    className="delete-btn"
                    onClick={() => handleDeleteItem(item.id)}
                    title="Delete item"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <AddItemModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddItem={handleAddItem}
      />
      
      <EditItemModal
        isOpen={isEditModalOpen}
        item={itemToEdit}
        onClose={handleCancelEdit}
        onSave={handleSaveEdit}
      />
      
      <ConfirmationModal
        isOpen={isConfirmOpen}
        title="Delete Item"
        message="Do you want to remove this item?"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        confirmText="Yes"
        cancelText="No"
      />
    </div>
  );
};

export default PantryDisplay;
