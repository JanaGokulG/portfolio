import React, { useState, useEffect } from 'react';
import { openLatestResume } from '../utils/resume';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobile = () => setMobileOpen((prev) => !prev);
  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header id="navbar" className={isScrolled ? 'scrolled' : ''}>
        <div className="header-inner">
          <a className="logo" href="#">Jana Gokul G</a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Work</a></li>
            <li><a href="#contact">Contact</a></li>
            <li>
              <button
                onClick={openLatestResume}
                className="btn btn-outline"
                style={{ padding: '0.4rem 1.2rem', fontSize: '11px', marginTop: '-2px' }}
              >
                Resume
              </button>
            </li>
          </ul>
          <button
            className={`hamburger ${mobileOpen ? 'open' : ''}`}
            id="hamburger"
            onClick={toggleMobile}
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* MOBILE NAVIGATION MENU */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`} id="mobileMenu">
        <a href="#about" onClick={closeMobile}>About</a>
        <a href="#skills" onClick={closeMobile}>Skills</a>
        <a href="#projects" onClick={closeMobile}>Work</a>
        <a href="#contact" onClick={closeMobile}>Contact</a>
        <button
          onClick={(e) => {
            openLatestResume(e);
            closeMobile();
          }}
          style={{
            background: 'none',
            border: 'none',
            fontFamily: 'var(--font-h)',
            fontSize: '2rem',
            fontWeight: 700,
            color: 'var(--accent2)',
            cursor: 'pointer',
          }}
        >
          Resume
        </button>
      </div>
    </>
  );
}
