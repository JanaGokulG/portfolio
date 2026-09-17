import React from 'react';

export default function Footer() {
  return (
    <footer>
      <span>
        &copy; {new Date().getFullYear()}{' '}
        <span
          style={{
            background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 700,
          }}
        >
          Jana Gokul G
        </span>
        . All rights reserved.
      </span>
      <div className="footer-right">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Work</a>
        <a href="#contact">Contact</a>
      </div>
    </footer>
  );
}
