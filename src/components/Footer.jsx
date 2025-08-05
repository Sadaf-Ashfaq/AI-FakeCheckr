// Footer.jsx
import React from 'react';
import { Shield, Mail, Github, Linkedin, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-wrapper">
        <div className="footer-top">
          <div className="footer-brand">
            <Shield className="footer-logo-icon" />
            <span className="footer-logo-text">FakeCheckr</span>
          </div>
          <div className="footer-links">
            <a href="#" className="footer-link">Home</a>
            <a href="#" className="footer-link">About</a>
            <a href="#" className="footer-link">Privacy</a>
          </div>
          <div className="footer-social">
            <a href="#" className="social-link" aria-label="Twitter"><Twitter className="social-icon" /></a>
            <a href="#" className="social-link" aria-label="LinkedIn"><Linkedin className="social-icon" /></a>
            <a href="#" className="social-link" aria-label="GitHub"><Github className="social-icon" /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-text">© 2025 FakeCheckr. All rights reserved. | support@fakecheckr.com</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

