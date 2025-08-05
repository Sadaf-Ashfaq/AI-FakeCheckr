// Navbar.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Menu, X, Home, Search, Info, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-wrapper">
        <div className="navbar-content">
          {/* Logo */}
          <div className="logo-container">
            <Shield className="logo-icon" />
            <span className="logo-text">FakeCheckr</span>
          </div>

          {/* Desktop Navigation */}
          <div className="desktop-nav">
            <Link to="/" className="nav-link">
              <Home className="nav-icon" />
              <span>Home</span>
            </Link>
            <Link to="/scan" className="nav-link">
              <Search className="nav-icon" />
              <span>Scan</span>
            </Link>
            <Link to="/about" className="nav-link">
              <Info className="nav-icon" />
              <span>About</span>
            </Link>
            <Link to="/login" className="nav-link login-btn">
              <User className="nav-icon" />
              <span>Login</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="mobile-menu-btn">
            <button onClick={toggleMenu} className="menu-toggle" aria-label="Toggle mobile menu">
              {isMenuOpen ? <X className="menu-icon" /> : <Menu className="menu-icon" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mobile-nav">
            <div className="mobile-nav-content">
              <Link to="/" className="mobile-nav-link" onClick={toggleMenu}>
                <Home className="nav-icon" />
                <span>Home</span>
              </Link>
              <Link to="/scan" className="mobile-nav-link" onClick={toggleMenu}>
                <Search className="nav-icon" />
                <span>Scan</span>
              </Link>
              <Link to="/about" className="mobile-nav-link" onClick={toggleMenu}>
                <Info className="nav-icon" />
                <span>About</span>
              </Link>
              <Link to="/login" className="mobile-nav-link mobile-login-btn" onClick={toggleMenu}>
                <User className="nav-icon" />
                <span>Login</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

