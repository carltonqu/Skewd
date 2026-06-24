import { useState } from 'react';
import './Navbar.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home', active: true },
    { name: 'Franchise', href: '#franchise', active: false },
    { name: 'Contact us', href: '#contact', active: false },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#home" className="navbar-logo">
          <img src="/images/skewd-logo.png" alt="Skew'd - Deep Fried Skewers" />
        </a>

        <button 
          className="navbar-toggle" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
        </button>

        <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className={link.active ? 'active' : ''}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a href="#franchise" className="navbar-cta">
          Be a franchisee
        </a>
      </div>
    </nav>
  );
}

export default Navbar;