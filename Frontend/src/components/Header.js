// src/components/Header.js

import React from 'react';
import { useAuth } from './AuthContext';
import { Link } from 'react-router-dom';
import '../styles/Header.css'; // Import styles for the header

function Header() {
  const { currentUser, logOut } = useAuth();

  return (
    <header>
      <div className="header">
        <h2>Welcome, {currentUser ? currentUser.displayName : 'Guest'}</h2>
        <button onClick={logOut}>Log Out</button>
      </div>
      <h1 className="store-title">Auto Parts Store</h1>
      <nav>
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li>
            <Link to="/cart" className="nav-link">Cart</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;