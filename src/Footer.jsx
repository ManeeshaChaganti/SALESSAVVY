// Footer.jsx
import React from 'react';
import './assets/styles.css';
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <h3 className="footer-title">SalesSavvy</h3>
          <p className="footer-tagline">Your one-stop shop for all your needs</p>
        </div>
       <div className="footer-links">
  <Link to="/about">About Us</Link>
  <Link to="/contact">Contact</Link>
  <Link to="/terms">Terms of Service</Link>
  <Link to="/privacy">Privacy Policy</Link>
</div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 SalesSavvy. All rights reserved.</p>
      </div>
    </footer>
  );
}
