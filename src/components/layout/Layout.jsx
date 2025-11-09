import React, { useState, useEffect } from 'react'
import './Layout.css'
import { FaHome, FaCog, FaInfoCircle, FaBriefcase, FaEnvelope } from 'react-icons/fa'

function Layout({ children }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = (window.scrollY / windowHeight) * 100
      setScrollProgress(scrolled)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <div className="layout">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>
      
      <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
        <div className="header-container">
          <div className="header-logo">
            <img src="/logo.png" alt="CrossLink" className="logo-image" />
          </div>
          
          <nav className={`header-nav ${isMobileMenuOpen ? 'header-nav-open' : ''}`}>
            <button onClick={() => scrollToSection('home')} className="nav-link">
              <FaHome className="nav-icon" />
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="nav-link">
              <FaCog className="nav-icon" />
              Services
            </button>
            <button onClick={() => scrollToSection('about')} className="nav-link">
              <FaInfoCircle className="nav-icon" />
              About
            </button>
            <button onClick={() => scrollToSection('projects')} className="nav-link">
              <FaBriefcase className="nav-icon" />
              Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className="nav-link nav-link-primary">
              <FaEnvelope className="nav-icon" />
              Contact Us
            </button>
          </nav>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
          </button>
        </div>
      </header>

      <main className="layout-main">
        {children}
      </main>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-section">
              <img src="/logo.png" alt="CrossLink" className="footer-logo" />
              <p className="footer-tagline">Guarding Your Digital World</p>
            </div>

            <div className="footer-section">
              <h3 className="footer-title">Quick Links</h3>
              <div className="footer-links">
                <button onClick={() => scrollToSection('services')} className="footer-link">Services</button>
                <button onClick={() => scrollToSection('about')} className="footer-link">About</button>
                <button onClick={() => scrollToSection('projects')} className="footer-link">Projects</button>
                <button onClick={() => scrollToSection('contact')} className="footer-link">Contact</button>
              </div>
            </div>

            <div className="footer-section">
              <h3 className="footer-title">Contact Info</h3>
              <div className="footer-contact">
                <p>+123-456-7890</p>
                <p>hello@crosslink.com</p>
                <p>www.crosslink.com</p>
              </div>
            </div>

            <div className="footer-section">
              <h3 className="footer-title">Location</h3>
              <p>Manila, Philippines</p>
              <p>Available Worldwide</p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 CrossLink IT Innovation Service, Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout

