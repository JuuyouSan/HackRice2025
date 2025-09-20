import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import "./Navbar.css";
import { LuCarrot } from "react-icons/lu";
import { CiMoneyCheck1 } from "react-icons/ci";

interface NavbarProps {
  onNavigate: (page: 'home' | 'spendings') => void;
  currentPage: 'home' | 'spendings';
  user?: any;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, user }) => {
  const { logout } = useAuth0();

  const handleLogout = () => {
    logout({ logoutParams: { returnTo: window.location.origin } });
  };

  return (
    <nav className="navbar">
      <div className="nav-buttons">
        <button 
          className={`nav-button home-button ${currentPage === 'home' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
        >
          <span className="nav-icon"><LuCarrot /></span>
          <span className="nav-label">Home</span>
        </button>
        <button 
          className={`nav-button spendings-button ${currentPage === 'spendings' ? 'active' : ''}`}
          onClick={() => onNavigate('spendings')}
        >
          <span className="nav-icon"><CiMoneyCheck1 /></span>
          <span className="nav-label">Spendings</span>
        </button>
      </div>
      <div className="user-section">
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
