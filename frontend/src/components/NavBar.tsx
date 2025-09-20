import React from "react";
import "./Navbar.css";
import { LuCarrot } from "react-icons/lu";
import { CiMoneyCheck1 } from "react-icons/ci";


const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <button className="nav-button home-button">
        <span className="nav-icon"><LuCarrot /></span>
        <span className="nav-label">Home</span>
      </button>
      <button className="nav-button spendings-button">
        <span className="nav-icon"><CiMoneyCheck1 />
        </span>
        <span className="nav-label">Spendings</span>
      </button>
    </nav>
  );
};

export default Navbar;
