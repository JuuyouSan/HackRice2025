import React from "react";
import "./Navbar.css";

interface NavbarProperties {
  userName?: string;
  onLogout?: () => void;
}

const Navbar: React.FC<NavbarProperties> = ({ userName, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>PANTRY PAL</h1>
      </div>
      <div className="navbar-menu">
        {userName && (
            <div className="navbar-user">
                <span>{userName}</span>
            </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
