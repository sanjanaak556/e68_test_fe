import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <ul style={styles.navList}>
        <li><Link to="/login" style={styles.link}>Login</Link></li>
        <li><Link to="/register" style={styles.link}>Register</Link></li>
        <li><Link to="/profile" style={styles.link}>Profile</Link></li>
      </ul>
    </nav>
  )
}

//inline styles
const styles = {
  navbar: {
    backgroundColor: '#333',
    padding: '8px 15px',
  },
  navList: {
    listStyle: 'none',
    display: 'flex',
    gap: '15px',
    margin: 0,
    padding: 0,
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '16px',
  },
}

export default Navbar
