import React, { useState, useEffect, useRef } from 'react';
import { openLatestResume } from '../utils/resume';

const terminalData = {
  whoami: "Jana Gokul G — 3rd-year M.Sc. Software Systems student at PSG College of Technology, Department of Applied Mathematics and Computational Sciences.",
  education: "• M.Sc. in Software Systems (5-Year Integrated Master's Programme)\n  PSG College of Technology, Coimbatore (2024 - 2029) | CGPA: 8.80\n• XII (State Board) — Adharsh Vidhyalaya Matric. Hr. Sec. School, Palladam (2024) | 97.17%\n• X (State Board) — Adharsh Vidhyalaya Matric. Hr. Sec. School, Palladam (2022) | 96.00%",
  skills: "• Programming Languages: Python, C, C++, JavaScript, Java\n• Web Development: MERN Stack (MongoDB, Express, React, Node.js)\n• Databases: Oracle, MongoDB\n• Tools & APIs: Git, Tkinter, yfinance API, POSIX APIs, Mistral ML Model\n• Operating Systems: Linux, Windows",
  projects: "• Tale Treasury (MERN Stack + Groq API + SSE)\n• Deepfake Detection (Python + PyTorch + EfficientNet-B0 + Grad-CAM)\n• Autotrading System (Python + Tkinter + yfinance API)\n• Unified Admin Console (C + POSIX APIs)\n• Nexus LMS (React + Express + PostgreSQL)\n• FTP Server GUI (Python + Socket API)",
  activities: "• Deputy Coordinator for Axios 2026, QA Team\n• Organized peer-learning sessions\n• Certification: Prompt Engineering"
};

export default function About() {
  const [activeCmd, setActiveCmd] = useState('whoami');
  const [terminalOutput, setTerminalOutput] = useState('');
  const [yearsExp, setYearsExp] = useState(0);
  const [coreProjects, setCoreProjects] = useState(0);
  const [cgpa, setCgpa] = useState(0);

  const statsRef = useRef(null);

  // Terminal Typing Simulation Effect
  useEffect(() => {
    let isCancelled = false;
    const text = terminalData[activeCmd];
    setTerminalOutput('');

    const lines = text.split('\n');
    let currentLineIdx = 0;
    let accumulatedText = '';

    const typeLine = () => {
      if (isCancelled || currentLineIdx >= lines.length) return;
      const currentLineText = lines[currentLineIdx];
      let charIdx = 0;

      const typeChar = () => {
        if (isCancelled) return;
        if (charIdx < currentLineText.length) {
          accumulatedText += currentLineText[charIdx++];
          setTerminalOutput(accumulatedText);
          setTimeout(typeChar, 8);
        } else {
          currentLineIdx++;
          if (currentLineIdx < lines.length) {
            accumulatedText += '\n';
            setTerminalOutput(accumulatedText);
            setTimeout(typeLine, 20);
          }
        }
      };
      typeChar();
    };

    typeLine();

    return () => {
      isCancelled = true;
    };
  }, [activeCmd]);

  // Animated Counter Stats
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    let hasRun = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun) {
          hasRun = true;
          
          // Animate core projects (6)
          let cp = 0;
          const cpTimer = setInterval(() => {
            cp += 1;
            setCoreProjects(cp);
            if (cp >= 6) clearInterval(cpTimer);
          }, 100);

          // Animate CGPA (8.8)
          let g = 0;
          const gTimer = setInterval(() => {
            g = parseFloat((g + 0.44).toFixed(2));
            if (g >= 8.8) {
              setCgpa(8.8);
              clearInterval(gTimer);
            } else {
              setCgpa(g);
            }
          }, 35);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about">
      <div className="about-grid">
        <div className="about-text reveal visible">
          <div className="section-label">About Me</div>
          <h2 className="section-title">
            A little about<br /><span className="grad">myself</span>
          </h2>
          <p>
            Hello! I'm <strong>Jana Gokul G</strong>, a passionate software developer. I’m currently a 3rd-year M.Sc. Software Systems student at PSG College of Technology, Coimbatore, with a strong interest in exploring the latest advancements in technology and software development.
          </p>
          <p>
            I am deeply motivated to grow and learn continuously in this ever-evolving field. I’m particularly excited about gaining hands-on experience, contributing to impactful projects, and building a strong foundation in areas such as software engineering, full-stack development, and cloud technologies. I enjoy connecting with professionals and fellow students to exchange knowledge, gain insights, and collaborate on innovative ideas.
          </p>

          <div className="about-stats" ref={statsRef}>
            <div className="stat-card glass-card">
              <div className="stat-val">0+</div>
              <div className="stat-lbl">Years Exp.</div>
            </div>
            <div className="stat-card glass-card">
              <div className="stat-val">{coreProjects}+</div>
              <div className="stat-lbl">Core Projects</div>
            </div>
            <div className="stat-card glass-card">
              <div className="stat-val">{cgpa > 0 ? `${cgpa}+` : '0+'}</div>
              <div className="stat-lbl">Academic CGPA</div>
            </div>
          </div>

          <div style={{ marginTop: '1.8rem' }}>
            <button
              onClick={openLatestResume}
              className="btn btn-primary"
              id="btnViewResume"
            >
              <span>View Resume</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Interactive Terminal Console */}
        <div className="terminal-card glass-card reveal visible">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="terminal-dot td-red"></span>
              <span className="terminal-dot td-yellow"></span>
              <span className="terminal-dot td-green"></span>
            </div>
            <span className="terminal-title">developer@janagokul:~</span>
            <div style={{ width: '42px' }}></div>
          </div>
          <div className="terminal-body">
            <div className="terminal-cmd-line">
              <span className="terminal-prompt">guest@janagokul:~$</span>
              <span className="terminal-input" id="terminalInput">{activeCmd}</span>
            </div>
            <div className="terminal-output" id="terminalOutput">
              {terminalOutput}
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem 1.5rem' }}>
            <div className="terminal-btn-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))' }}>
              {['whoami', 'education', 'skills', 'projects', 'activities'].map((cmd) => (
                <button
                  key={cmd}
                  className={`terminal-btn ${activeCmd === cmd ? 'active' : ''}`}
                  onClick={() => setActiveCmd(cmd)}
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
