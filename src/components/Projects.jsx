import React, { useState } from 'react';

const projectsList = [
  {
    id: 1,
    title: 'FTP Server GUI',
    category: 'python',
    image: 'assets/ftp_server.png',
    tags: ['Python', 'FTP Protocol', 'Socket API', 'GUI'],
    desc: 'A Python-based application that simulates core FTP commands through an interactive GUI. Enables users to send and receive files seamlessly, with all transferred files stored in a designated local directory.',
    github: 'https://github.com/JanaGokulG',
  },
  {
    id: 2,
    title: 'Nexus (Nucleus) LMS',
    category: 'web',
    image: 'assets/nexus_classroom.png',
    tags: ['React.js', 'Node.js', 'Express', 'PostgreSQL'],
    desc: 'A centralized learning management system built for the department, inspired by Google Classroom. Features secure role-based portals for student dashboards, faculty resource sharing, and admin user controls.',
    github: 'https://github.com/JanaGokulG',
  },
  {
    id: 3,
    title: 'Autotrading System',
    category: 'python',
    image: 'assets/trading_system.png',
    tags: ['Python', 'Tkinter', 'yFinance API', 'Algorithms'],
    desc: 'Allows users to simulate trades, manage a virtual stock portfolio, and track transaction history in real time. Perfect for learning technical indicators, built with Python, Tkinter, and yfinance API.',
    github: 'https://github.com/JanaGokulG/AUTOTRADINGSYSTEM',
  },
  {
    id: 4,
    title: 'Tale Treasury',
    category: 'web',
    image: 'assets/tale_treasury.png',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Mistral AI'],
    desc: 'An interactive MERN storyteller that generates dynamic, AI-crafted narratives in real time. It leverages the Mistral machine learning model API to adapt story branches based on custom user prompts.',
    github: 'https://github.com/JanaGokulG',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = projectsList.filter(
    (p) => filter === 'all' || p.category === filter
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
          className={`filter-tab ${filter === 'python' ? 'active' : ''}`}
          onClick={() => setFilter('python')}
        >
          Python
        </button>
        <button
          className={`filter-tab ${filter === 'web' ? 'active' : ''}`}
          onClick={() => setFilter('web')}
        >
          React / MERN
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
              <h3 className="project-title">{project.title}</h3>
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
