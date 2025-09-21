import React, { useState, useEffect } from 'react';
import { type FoodItem } from '../types';
import './EditItemModal.css';

interface EditItemModalProps {
  isOpen: boolean;
  item: FoodItem | null;
  onClose: () => void;
  onSave: (itemId: string, updates: Partial<FoodItem>) => void;
}

const EditItemModal: React.FC<EditItemModalProps> = ({ isOpen, item, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    quantity: 1,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Update form data when item changes
  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        quantity: item.quantity,
      });
      setErrors({});
    }
  }, [item]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseFloat(value) || 0 : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleQuantityChange = (delta: number) => {
    const newQuantity = Math.max(0.01, formData.quantity + delta);
    setFormData(prev => ({
      ...prev,
      quantity: newQuantity
    }));
    
    // Clear quantity error
    if (errors.quantity) {
      setErrors(prev => ({
        ...prev,
        quantity: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Item name is required';
    }

    if (formData.quantity <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm() || !item) {
      return;
    }

    onSave(item.id, {
      name: formData.name.trim(),
      quantity: formData.quantity,
    });
    onClose();
  };

  const handleClose = () => {
    setFormData({
      name: '',
      quantity: 1,
    });
    setErrors({});
    onClose();
  };

  if (!isOpen || !item) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Item</h2>
          <button className="close-btn" onClick={handleClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="name">Item Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g., Tomatoes, Chicken Breast"
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity *</label>
            <div className="quantity-controls">
              <button
                type="button"
                className="quantity-btn minus-btn"
                onClick={() => handleQuantityChange(-0.1)}
                disabled={formData.quantity <= 0.1}
              >
                −
              </button>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                min="0.01"
                step="0.1"
                className={errors.quantity ? 'error' : ''}
              />
              <button
                type="button"
                className="quantity-btn plus-btn"
                onClick={() => handleQuantityChange(0.1)}
              >
                +
              </button>
            </div>
            <div className="unit-display">
              <span>Unit: {item.unit}</span>
            </div>
            {errors.quantity && <span className="error-message">{errors.quantity}</span>}
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditItemModal;
