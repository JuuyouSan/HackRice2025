import { useState } from 'react';
import './App.css'
import Navbar from './components/Navbar'
import HomePage from './components/HomePage'
import './index.css'; 

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'spendings'>('home');

  const handleNavigation = (page: 'home' | 'spendings') => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'spendings':
        return <div className="main-content"><h1>Spendings Page</h1></div>;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app">
      {renderCurrentPage()}
      <Navbar onNavigate={handleNavigation} currentPage={currentPage}/>
    </div>
  )
}

export default App
