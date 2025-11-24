import React from 'react';

const Home = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      background: '',
    }}>
      {/* Main Content */}
      <div style={{ padding: '40px', flex: 1 }}>
        <h1 style={{ color: '#343a40' }}>Welcome to MediReach</h1>
        <p1>Select an option from the menu to continue.</p1>
      </div>

      {/* Footer */}
      <footer style={{
        background: '#343a40',
        color: '#fff',
        textAlign: 'center',
        padding: '20px 10px',
      }}>
        {/* <div style={{ marginBottom: '10px' }}>
          <a href="/" style={footerLink}>Home</a>
          <a href="/about" style={footerLink}>About</a>
          <a href="/contact" style={footerLink}>Contact</a>
        </div> */}
        <div style={{ fontSize: '20px', marginBottom: '8px' }}>
          {/* Unicode Icons - replace with FontAwesome if preferred */}
          <a href="https://facebook.com" style={iconStyle} aria-label="Facebook">📘</a>
          <a href="https://twitter.com" style={iconStyle} aria-label="Twitter">🐦</a>
          <a href="https://instagram.com" style={iconStyle} aria-label="Instagram">📸</a>
        </div>
        <p style={{ fontSize: '14px' }}>&copy; {new Date().getFullYear()} MediReach. All rights reserved.</p>
      </footer>
    </div>
  );
};

// Footer styles
const footerLink = {
  color: '#ccc',
  margin: '0 12px',
  textDecoration: 'none',
  fontSize: '16px',
};

const iconStyle = {
  color: '#fff',
  margin: '0 10px',
  textDecoration: 'none',
};

export default Home;
