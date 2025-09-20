import React from 'react';
import PantryDisplay from './PantryDisplay.tsx';
import './HomePage.css';

const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <PantryDisplay />
    </div>
  );
};

export default HomePage;
