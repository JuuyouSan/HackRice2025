import React from 'react';
import PantryDisplay from './PantryDisplay';
import GeminiChat from './GeminiChat';
import { usePantryItems } from '../hooks/usePantryItems';
import './HomePage.css';

const HomePage: React.FC = () => {
  const { items, loading, error, addItem, removeItem, updateItem } = usePantryItems();

  return (
    <div className="home-page">
      <div className="pantry-section">
        <PantryDisplay 
          items={items}
          onAddItem={addItem}
          onRemoveItem={removeItem}
          onUpdateItem={updateItem}
          loading={loading}
          error={error}
        />
      </div>
      
      <div className="chat-section">
        <GeminiChat pantryItems={items} />
      </div>
    </div>
  );
};

export default HomePage;
