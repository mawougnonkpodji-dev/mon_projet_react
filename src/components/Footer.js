import React from 'react';
import '../css/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Programmes et parcours</h3>
          <ul>
            <li>Métiers du digital</li>
            <li><a href="#ateliers">Ateliers</a></li>
            <li><a href="#mento">Mentorats</a></li>
            <li><a href="#hakath">Hackathons</a></li>
          </ul>
        </div>
       
        <div className="footer-section">
          <h3>Pages informations</h3>
          <ul>
            <li><a href="#about">À propos</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#testimonials">Témoignages</a></li>
            <li><a href="#partners">Partenaires</a></li>
            <li><a href="#careers">Carrières</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 GeekCoding4Kids. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

export default Footer;
