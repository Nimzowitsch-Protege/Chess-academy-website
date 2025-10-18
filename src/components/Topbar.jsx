import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Topbar.css';

const Topbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="topbar">
      <NavLink to="/" className="logo">Thochukwu Orjinweke.</NavLink>

      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={isOpen ? 'nav-links open' : 'nav-links'}>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
            About Me
          </NavLink>
        </li>
        <li>
          <NavLink to="/services" className={({ isActive }) => isActive ? 'active' : ''}>
            Lessons
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Topbar;