import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './SlideMenu.css';

const SlideMenu = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  return (
    <div className="slide-menu-container">
      <button className="menu-button" onClick={toggleMenu}>
        &#8942; {/* 3-dot icon */}
      </button>

      {open && (
        <div className="menu-dropdown">
          <Link to="/hospitals" className="menu-item" onClick={toggleMenu}>Nearby Hospitals</Link>
          <Link to="/donors" className="menu-item" onClick={toggleMenu}>Blood Donors</Link>
          <Link to="/sos" className="menu-item" onClick={toggleMenu}>SOS Alert</Link>
        </div>
      )}
    </div>
  );
};

export default SlideMenu;
