import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header>
      <h1>Amplii</h1>
      <div className="menu-toggle" id="menu-toggle" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <nav id="navbar" className={isOpen ? 'active' : ''}>
        <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
        <Link to="/portfolio" onClick={() => setIsOpen(false)}>Portfolio</Link>
        <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
      </nav>
    </header>
  );
};

export default Header;
