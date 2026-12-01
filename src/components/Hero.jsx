import React, { useState, useEffect, useRef } from 'react';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const profileRef = useRef(null);

  useEffect(() => {
    const phrases = [
      'M.Sc. Software Systems Student',
      'Full-Stack Developer',
      'Tech Enthusiast',
      'Creative Problem Solver',
    ];

    let pi = 0;
    let ci = 0;
    let del = false;
    let timeoutId = null;

    const type = () => {
      const ph = phrases[pi];
      if (!del) {
        ci++;
        setTypedText(ph.slice(0, ci));
        if (ci === ph.length) {
          del = true;
          timeoutId = setTimeout(type, 2000);
          return;
        }
      } else {
        ci--;
        setTypedText(ph.slice(0, ci));
        if (ci === 0) {
          del = false;
          pi = (pi + 1) % phrases.length;
        }
      }
      timeoutId = setTimeout(type, del ? 40 : 80);
    };

    timeoutId = setTimeout(type, 1200);

    return () => clearTimeout(timeoutId);
  }, []);

  // 3D Profile Card Interactive Mouse Move Effect
  const handleMouseMove = (e) => {
    const card = profileRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const ax = -(y / (rect.height / 2)) * 12;
    const ay = (x / (rect.width / 2)) * 12;

    card.style.transform = `perspective(1000px) rotateX(${ax}deg) rotateY(${ay}deg) translateY(-5px)`;
  };

  const handleMouseLeave = () => {
    const card = profileRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section id="hero">
      <div className="hero-content">
        <span className="hero-chip">
          <span className="hero-chip-dot"></span> Available for work
        </span>
        <h1 className="hero-title">
          <span className="grad">Creative</span>
          <br />
          <span>Developer</span>
        </h1>
        <p className="hero-subtitle">
          <span className="hero-subtitle-static">Hello, I'm a </span>
          <span className="tw">{typedText}</span>
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            <span>View My Work</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#contact" className="btn btn-outline">Get in Touch</a>
        </div>
      </div>

      <div className="hero-graphic">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        
        {/* Glass Profile Card */}
        <div
          className="profile-card glass-card"
          ref={profileRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">
              <svg viewBox="0 0 24 24">
                <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
              </svg>
            </div>
            <span className="profile-avatar-badge" title="Available for work"></span>
          </div>
          <h3 className="profile-title">Jana Gokul G</h3>
          <p className="profile-desc">Software Engineering Student &amp; Backend Developer.</p>

          <div className="profile-stats">
            <div className="profile-stat-item">
              <span className="profile-stat-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
                Active Projects
              </span>
              <span className="profile-stat-val">06</span>
            </div>
            <div className="profile-stat-item">
              <span className="profile-stat-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                Academic CGPA
              </span>
              <span className="profile-stat-val">8.80 / 10</span>
            </div>
            <div className="profile-stat-item">
              <span className="profile-stat-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
                Core Stack
              </span>
              <span className="profile-stat-val">Python &amp; MERN</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-line"></div>
        <div className="scroll-text">Scroll</div>
      </div>
    </section>
  );
}
