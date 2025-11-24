import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./header.css";
import logo from "../css/GeekCoding4Kids-removebg-preview.png";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="navbar">
      <div className="logo-container">
        <img src={logo} alt="Logo GeekCoding4Kids" className="logo-image" />
      </div>

      <div className="menu-icon" onClick={toggleMenu}>
        <div className={isOpen ? "bar bar1 change" : "bar bar1"}></div>
        <div className={isOpen ? "bar bar2 change" : "bar bar2"}></div>
        <div className={isOpen ? "bar bar3 change" : "bar bar3"}></div>
      </div>

      <nav className={isOpen ? "nav-menu open" : "nav-menu"}>
        <ul>
          <li><Link to="/">Accueil</Link></li>
          <li><Link to="/apropos">À propos</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/evenements">Événements</Link></li>
          <li><Link to="/connexion">Connexion</Link></li>
          <li><Link to="/inscription">Inscription</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
