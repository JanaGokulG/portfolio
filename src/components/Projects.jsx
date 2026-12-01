import React, { useState } from 'react';

const projectsList = [
  {
    id: 1,
    title: 'Tale Treasury',
    category: 'web',
    date: 'February 2026 – April 2026',
    image: 'assets/tale_treasury.png',
    tags: ['MERN Stack', 'Groq API', 'SSE', 'MongoDB Atlas', 'Google OAuth'],
    desc: 'Built and deployed a full-stack MERN storytelling app (Vercel, Render, MongoDB Atlas) for children aged 8–11 with branching, choice-driven stories. Engineered an Express SSE proxy to the Groq LLM API for live chapter streaming with rate-limit retries and fallback across 3 models, plus MongoDB auto-save/restore, PDF export (jsPDF), JWT & Google OAuth login, and 6 achievement trophies.',
    github: 'https://github.com/JanaGokulG/Tale-Treasury',
  },
  {
    id: 2,
    title: 'Deepfake Detection',
    category: ['ai', 'python'],
    date: 'August 2026 – October 2026',
    image: 'assets/deepfake_detection.png',
    tags: ['Python', 'PyTorch', 'EfficientNet-B0', 'Grad-CAM'],
    desc: 'Built explainable deepfake detectors for images and videos using EfficientNet-B0 CNNs trained on GAN, diffusion, and Photoshop-manipulated data. Achieved 94.50% accuracy (98.91% ROC-AUC) on images and 98.75% accuracy (99.64% ROC-AUC) on videos, with Grad-CAM heatmaps, bounding boxes around manipulated regions, and timestamped frame-level video analysis.',
    github: 'https://github.com/JanaGokulG',
  },
  {
    id: 3,
    title: 'Autotrading System',
    category: 'python',
    date: 'July 2025 – September 2025',
    image: 'assets/trading_system.png',
    tags: ['Python', 'Tkinter', 'yfinance API', 'Algorithms'],
    desc: 'Simulated stock trades using real-time market data fetched via the yfinance API. Implemented 3 rolling-window strategies (full history, 5-candle, and 10-candle) combined by majority vote to generate Buy/Sell/Hold signals at every price point, paired with a Tkinter GUI for virtual portfolio management and full transaction history.',
    github: 'https://github.com/JanaGokulG/AUTOTRADINGSYSTEM',
  },
  {
    id: 4,
    title: 'Unified Admin Console (UAC)',
    category: 'systems',
    date: 'March 2026 – April 2026',
    image: 'assets/terminal_x.png',
    tags: ['C', 'POSIX APIs', 'Linux Shell', 'System IPC'],
    desc: 'Developed a Linux administration console integrating process, file, user, and network management. Implemented live system monitoring within a single terminal application showcasing fork, pipe, shared memory, and semaphores.',
    github: 'https://github.com/JanaGokulG/unified-admin-interface',
  },
  {
    id: 5,
    title: 'Nexus (Nucleus) LMS',
    category: 'web',
    date: '2025',
    image: 'assets/nexus_classroom.png',
    tags: ['React.js', 'Node.js', 'Express', 'PostgreSQL'],
    desc: 'A centralized learning management system built for the department, inspired by Google Classroom. Features secure role-based portals for student dashboards, faculty resource sharing, and admin user controls.',
    github: 'https://github.com/JanaGokulG',
  },
  {
    id: 6,
    title: 'FTP Server GUI',
    category: 'python',
    date: '2025',
    image: 'assets/ftp_server.png',
    tags: ['Python', 'FTP Protocol', 'Socket API', 'GUI Shell'],
    desc: 'A Python-based application that simulates core FTP commands through an interactive GUI. Enables users to send and receive files seamlessly with local directory storage.',
    github: 'https://github.com/JanaGokulG',
  }
];

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = projectsList.filter(
    (p) =>
      filter === 'all' ||
      (Array.isArray(p.category) ? p.category.includes(filter) : p.category === filter)
  );

  return (
    <section id="projects">
      <div className="section-label reveal visible">Portfolio</div>
      <h2 className="section-title reveal visible">
        Selected <span className="grad">Projects</span>
      </h2>

      {/* Project Live Filter Tabs */}
      <div className="projects-filter-bar reveal visible">
        <button
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Projects
        </button>
        <button
          className={`filter-tab ${filter === 'web' ? 'active' : ''}`}
          onClick={() => setFilter('web')}
        >
          React / MERN
        </button>
        <button
          className={`filter-tab ${filter === 'ai' ? 'active' : ''}`}
          onClick={() => setFilter('ai')}
        >
          AI / Deep Learning
        </button>
        <button
          className={`filter-tab ${filter === 'systems' ? 'active' : ''}`}
          onClick={() => setFilter('systems')}
        >
          C / Systems
        </button>
        <button
          className={`filter-tab ${filter === 'python' ? 'active' : ''}`}
          onClick={() => setFilter('python')}
        >
          Python
        </button>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card glass-card reveal visible">
            <div className="project-thumb">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-info">
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="ptag">{tag}</span>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
                <h3 className="project-title" style={{ marginBottom: 0 }}>{project.title}</h3>
              </div>
              <div style={{ fontSize: '11px', color: 'var(--accent3)', fontWeight: 600, fontFamily: 'var(--font-mono)', marginBottom: '0.8rem' }}>
                {project.date}
              </div>
              <p className="project-desc">{project.desc}</p>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link-btn"
                >
                  <span>View Code</span>
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
