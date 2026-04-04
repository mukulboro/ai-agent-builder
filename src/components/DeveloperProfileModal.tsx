import React, { useState } from 'react';
import './DeveloperProfileModal.css';

interface DeveloperProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DeveloperProfileModal: React.FC<DeveloperProfileModalProps> = ({ isOpen, onClose }) => {
  const [activeSection, setActiveSection] = useState<'about' | 'skills' | 'projects' | 'decisions'>('about');

  if (!isOpen) return null;

  const sections = [
    { id: 'about', label: 'About Me', icon: '👤' },
    { id: 'skills', label: 'Skills', icon: '🛠️' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'decisions', label: 'Engineering Decisions', icon: '🧠' },
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel profile-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">✕</button>
        
        <header className="profile-header">
          <div className="profile-avatar-large"><img src="/Profile.png" alt="" /></div>
          <div className="profile-info">
            <h2 className="profile-name">Sabin Manandhar</h2>
            <p className="profile-title">Frontend Developer & AI Enthusiast</p>
          </div>
        </header>

        <nav className="profile-nav">
          {sections.map((section) => (
            <button
              key={section.id}
              className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => setActiveSection(section.id as any)}
            >
              <span className="nav-icon">{section.icon}</span>
              <span className="nav-label">{section.label}</span>
            </button>
          ))}
        </nav>

        <div className="profile-body">
          {activeSection === 'about' && (
            <section className="profile-section animate-in">
              <h3>About Me</h3>
              <p>
                I am a passionate Frontend Developer with a deep interest in building intelligent systems and 
                intuitive user experiences. I specialize in modern web technologies and AI integration.
              </p>
              <div className="about-stats">
                <div className="stat-card">
                  <span className="stat-value">1/2</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat-card">
                  <span className="stat-value">5+</span>
                  <span className="stat-label">Projects Completed</span>
                </div>
                <div className="stat-card">
                  <span className="stat-value">∞</span>
                  <span className="stat-label">Lines of Code</span>
                </div>
              </div>

              {/* Career Evolution Banner */}
              <div className="career-banner">
                <div className="banner-icon">🚀</div>
                <div className="banner-content">
                  <h4>Career Evolution</h4>
                  <p>Currently mastering Fullstack development to build end-to-end intelligent systems and uplift my career.</p>
                </div>
              </div>
            </section>
          )}

          {activeSection === 'skills' && (
            <section className="profile-section animate-in">
              <h3>Technical Skills</h3>
              <div className="skills-grid">
                <div className="skill-category">
                  <h4>Frontend</h4>
                  <div className="skill-tags">
                    <span>React</span> <span>TypeScript</span> <span>Next.js</span> <span>Tailwind CSS</span> <span>Material UI</span>
                  </div>
                </div>
                <div className="skill-category">
                  <h4>AI & Others</h4>
                  <div className="skill-tags">
                    <span>OpenAI API</span> <span>Git</span> <span>Docker</span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeSection === 'projects' && (
            <section className="profile-section animate-in">
              <h3>Featured Projects</h3>
              <div className="projects-list">
                <div className="project-card">
                  <h4>Meeting Room Booking System</h4>
                  <p>An industry-level system for booking meeting rooms with real-time availability and notifications.</p>
                </div>
                <div className="project-card">
                  <h4>Attendance Tracker</h4>
                  <p>A full-stack tracking system with automated leave workflows and role-based access control.</p>
                </div>
                <div className="project-card">
                  <h4>ETC Movies Streaming App</h4>
                  <p>Developed a high-performance streaming interface with real-time content synchronization and lazy-loaded assets.</p>
                </div>
              </div>
            </section>
          )}

          {activeSection === 'decisions' && (
            <section className="profile-section animate-in">
              <h3>Engineering Decisions</h3>
              <ul className="decisions-list">
                <li>
                  <strong>Why TypeScript?</strong> 
                  Ensuring type safety across the application reduces runtime errors and improves developer experience in complex codebases.
                </li>
                <li>
                  <strong>Modular Architecture</strong> 
                  Breaking down monolithic components into reusable, focused units facilitates easier testing and maintenance.
                </li>
                <li>
                  <strong>State Management Choice</strong> 
                  Using React Hooks (useState/useReducer) for local state and Context API for global state to keep the footprint small and performant.
                </li>
                <li>
                  <strong>MVVM Architecture</strong> 
                  Implementing Model-View-ViewModel patterns to cleanly separate business logic from UI presentation.
                </li>
              </ul>
            </section>
          )}
        </div>

        <footer className="profile-footer">
          <a href="/Sabin_Manandhar-CV.pdf" download className="btn btn-primary download-cv">
            <span className="btn-icon">📥</span> Download CV
          </a>
        </footer>
      </div>
    </div>
  );
};

export default DeveloperProfileModal;
