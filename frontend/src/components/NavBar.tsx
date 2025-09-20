import React from "react";
import "./Navbar.css";
import { LuCarrot } from "react-icons/lu";
import { CiMoneyCheck1 } from "react-icons/ci";

interface NavbarProps {
  onNavigate: (page: 'home' | 'spendings') => void;
  currentPage: 'home' | 'spendings';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  return (
    <nav className="navbar">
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
    </nav>
  );
};

export default Navbar;
