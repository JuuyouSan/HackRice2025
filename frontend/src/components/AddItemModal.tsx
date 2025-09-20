import React, { useState } from 'react';
import { type FoodItem } from '../types';
import './AddItemModal.css';

// Simplified unit system
const units = [
  { id: 1, name: 'Count', abbreviation: 'count' },
  { id: 2, name: 'Ounces', abbreviation: 'oz' },
  { id: 3, name: 'Grams', abbreviation: 'g' },
];

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (item: Omit<FoodItem, 'id'>) => void;
}

const AddItemModal: React.FC<AddItemModalProps> = ({ isOpen, onClose, onAddItem }) => {
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    unit: 'count', // Default to 'count'
    imageUrl: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleUnitChange = (unit: string) => {
    setFormData(prev => ({
      ...prev,
      unit: unit
    }));
    
    // Clear unit error
    if (errors.unit) {
      setErrors(prev => ({
        ...prev,
        unit: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Item name is required';
    }

    if (!formData.quantity || parseFloat(formData.quantity) <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0';
    }

    if (!formData.unit) {
      newErrors.unit = 'Unit is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const selectedUnit = units.find(u => u.abbreviation === formData.unit);
    if (!selectedUnit) {
      setErrors({ unit: 'Invalid unit selected' });
      return;
    }

    const newItem: Omit<FoodItem, 'id'> = {
      name: formData.name.trim(),
      quantity: parseFloat(formData.quantity),
      unit: selectedUnit.abbreviation,
      imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop'
    };

    onAddItem(newItem);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      name: '',
      quantity: '',
      unit: 'count',
      imageUrl: ''
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Item</h2>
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

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="quantity">Quantity *</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                min="0.01"
                step="0.01"
                placeholder="1"
                className={errors.quantity ? 'error' : ''}
              />
              {errors.quantity && <span className="error-message">{errors.quantity}</span>}
            </div>

            <div className="form-group">
              <label>Unit *</label>
              <div className="unit-radio-group">
                {units.map(unit => (
                  <label key={unit.id} className="unit-radio-option">
                    <input
                      type="radio"
                      name="unit"
                      value={unit.abbreviation}
                      checked={formData.unit === unit.abbreviation}
                      onChange={() => handleUnitChange(unit.abbreviation)}
                    />
                    <span className="radio-label">{unit.name}</span>
                  </label>
                ))}
              </div>
              {errors.unit && <span className="error-message">{errors.unit}</span>}
            </div>
          </div>


          <div className="form-group">
            <label htmlFor="imageUrl">Image URL (optional)</label>
            <input
              type="url"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleInputChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItemModal;
