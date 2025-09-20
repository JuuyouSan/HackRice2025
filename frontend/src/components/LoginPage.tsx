import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import './LoginPage.css';
import { PiHamburgerFill } from "react-icons/pi";


const LoginPage: React.FC = () => {
  const { loginWithRedirect, isLoading } = useAuth0();

  const handleLogin = () => {
    loginWithRedirect();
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
      {/* Background hamburger icons */}
      <div className="background-burgers">
        <PiHamburgerFill size={120} className="burger-1" />
        <PiHamburgerFill size={80} className="burger-2" />
        <PiHamburgerFill size={150} className="burger-3" />
        <PiHamburgerFill size={100} className="burger-4" />
        <PiHamburgerFill size={90} className="burger-5" />
        <PiHamburgerFill size={110} className="burger-6" />
      </div>
      
      <div className="login-container">
        <div className="login-header">
          <img src="/1rxkt8rrxkt8rrxkt.png" alt="Login icon" className="login-icon" />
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
            {isLoading ? 'Signing In...' : 'Sign In with Auth0'}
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
