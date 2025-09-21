import { useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import './App.css'
import NavBar from './components/NavBar'
import HomePage from './components/HomePage'
import LoginPage from './components/LoginPage'
import './index.css'; 

function App() {
  const { isAuthenticated, isLoading, user, error } = useAuth0();
  const [currentPage, setCurrentPage] = useState<'home' | 'spendings'>('home');

  const handleNavigation = (page: 'home' | 'spendings') => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'spendings':
        return <div className="main-content"><h1>Spendings Page</h1><div>Coming soon!</div></div>;
      default:
        return <HomePage />;
    }
  };

  // Debug logging
  console.log('Auth0 State:', { isAuthenticated, isLoading, user, error });

  if (isLoading) {
    return (
      <div className="app">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading Pantry Pal...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="loading-container">
          <h2>Authentication Error</h2>
          <p>{error.message}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className="app">
      {renderCurrentPage()}
      <NavBar 
        onNavigate={handleNavigation} 
        currentPage={currentPage}
        user={user}
      />
    </div>
  )
}

export default App
