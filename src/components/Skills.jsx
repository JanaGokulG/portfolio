import React, { useEffect, useRef, useState } from 'react';

const skillCategories = {
  lang: [
    { name: 'Python', pct: 88 },
    { name: 'C & C++', pct: 82 },
    { name: 'JavaScript', pct: 85 },
    { name: 'Java', pct: 70 }
  ],
  web: [
    { name: 'React & Node.js', pct: 84 },
    { name: 'Express.js & REST APIs', pct: 82 },
    { name: 'MongoDB & Oracle SQL', pct: 80 },
    { name: 'HTML5 / CSS3', pct: 90 }
  ],
  tools: [
    { name: 'Git & GitHub', pct: 88 },
    { name: 'POSIX APIs & Linux', pct: 85 },
    { name: 'Mistral ML Model API', pct: 80 },
    { name: 'Tkinter & yfinance API', pct: 82 }
  ]
};

function SkillRow({ skill }) {
  const trackRef = useRef(null);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const targetBlocks = Math.round(skill.pct / 10);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let count = 0;
          const timer = setInterval(() => {
            count++;
            setActiveCount(count);
            if (count >= targetBlocks) clearInterval(timer);
          }, 80);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [skill.pct]);

  return (
    <div className="skill-row">
      <div className="skill-info">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-pct">{skill.pct}%</span>
      </div>
      <div className="skill-meter-track" ref={trackRef}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className={`skill-meter-segment ${i < activeCount ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-label reveal visible">Capabilities</div>
      <h2 className="section-title reveal visible">
        What I <span className="grad">work with</span>
      </h2>

      <div className="skills-container">
        {/* Category 1: Languages */}
        <div className="skill-cat-card glass-card reveal visible">
          <h3>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
            </svg>
            Languages
          </h3>
          <div className="skill-items-grid">
            {skillCategories.lang.map((s) => (
              <SkillRow key={s.name} skill={s} />
            ))}
          </div>
        </div>

        {/* Category 2: Web Development */}
        <div className="skill-cat-card glass-card reveal visible">
          <h3>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            Web Development
          </h3>
          <div className="skill-items-grid">
            {skillCategories.web.map((s) => (
              <SkillRow key={s.name} skill={s} />
            ))}
          </div>
        </div>

        {/* Category 3: Databases & Tools */}
        <div className="skill-cat-card glass-card reveal visible">
          <h3>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            </svg>
            Databases &amp; Tools
          </h3>
          <div className="skill-items-grid">
            {skillCategories.tools.map((s) => (
              <SkillRow key={s.name} skill={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
