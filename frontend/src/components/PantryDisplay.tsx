import React from 'react';
import './PantryDisplay.css';

const PantryDisplay: React.FC = () => {
  const handleAddItem = () => {
    console.log('Add item clicked');
    // TODO: Implement add item functionality
  };

  return (
    <div className="pantry-display">
      <div className="pantry-header">
        <h2 className="pantry-title">What will we have today?</h2>
        <button className="add-item-btn" onClick={handleAddItem}>
          Add Item
        </button>
      </div>
      <div className="pantry-list">
        {/* Empty list for now - will be populated later */}
      </div>
    </div>
  );
};

export default PantryDisplay;
