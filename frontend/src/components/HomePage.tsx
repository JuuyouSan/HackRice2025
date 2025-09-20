import React from 'react';
import PantryDisplay from './PantryDisplay';
import { usePantryItems } from '../hooks/usePantryItems';
import './HomePage.css';

const HomePage: React.FC = () => {
  const { items, loading, error, addItem, removeItem, updateItem } = usePantryItems();

  return (
    <div className="home-page">
      <PantryDisplay 
        items={items}
        onAddItem={addItem}
        onRemoveItem={removeItem}
        onUpdateItem={updateItem}
        loading={loading}
        error={error}
      />
    </div>
  );
};

export default HomePage;
