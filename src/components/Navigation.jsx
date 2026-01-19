import React from 'react'
import './Navigation.css'

function Navigation({ activeSection, setActiveSection }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="gradient-text">JA</span>
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <a href="#home" className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>
              Home
            </a>
          </li>
          <li className="nav-item">
            <a href="#projects" className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}>
              Projects
            </a>
          </li>
          <li className="nav-item">
            <a href="#skills" className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}>
              Skills
            </a>
          </li>
          <li className="nav-item">
            <a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
