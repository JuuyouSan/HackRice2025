import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import './LoginPage.css';


const LoginPage: React.FC = () => {
  const { loginWithPopup, isLoading } = useAuth0();

  const handleLogin = () => {
    loginWithPopup();
  };

  if (isLoading) {
    return (
      <div className="login-page">
        <div className="login-container">
          <div className="loading-spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>Pantry Pal</h1>
          <br></br>
        </div>
        
        <div className="login-content">
          <br></br>
          <br></br>
          
          <button 
            className="login-button"
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </div>
        
        <div className="login-footer">
          <p>Don't have an account? Sign up is included!</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
