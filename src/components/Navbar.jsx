import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h1 style={styles.title}>Health Tracker</h1>
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/reports" style={styles.link}>Reports</Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: '#4CAF50',
    padding: '10px 20px',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    margin: 0,
    fontSize: '24px',
  },
  link: {
    color: 'white',
    marginLeft: '15px',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
};

export default Navbar;