import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    window.location.href = '/login';
  };

  const authLinks = (
    <div>
      <div className="profile-dropdown">
        <button className="profile-btn">Profile</button>
        <div className="dropdown-content">
          <button onClick={logout}>Logout</button>
        </div>
      </div>
    </div>
  );

  const guestLinks = (
    <div>
      <Link to="/login" style={{ textDecoration: 'none', color: '#000', marginRight: '1rem' }}>
        Login
      </Link>
      <Link to="/signup" style={{ textDecoration: 'none', color: '#000' }}>
        Sign Up
      </Link>
    </div>
  );

  return (
    <nav style={{ backgroundColor: '#FFC107', padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#000', fontSize: '1.5rem', fontWeight: 'bold' }}>
          Motolava
        </Link>
        {isAuthenticated ? authLinks : guestLinks}
      </div>
    </nav>
  );
};

export default Navbar;
