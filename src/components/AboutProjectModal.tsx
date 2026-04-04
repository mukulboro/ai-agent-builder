import React, { useState } from 'react';
import './AboutProjectModal.css';

interface AboutProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'about' | 'decisions';

const AboutProjectModal: React.FC<AboutProjectModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<TabType>('about');

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel about-project-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">✕</button>
        
        <header className="about-header">
          <div className="about-icon">🚀</div>
          <div className="about-title-group">
            <h2 className="about-title">About This Project</h2>
            <p className="about-subtitle">Architecting the future of AI Agent Profiling</p>
          </div>
        </header>

        <nav className="about-tabs">
          <button 
            className={`about-tab-btn ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => setActiveTab('about')}
          >
            Project Story
          </button>
          <button 
            className={`about-tab-btn ${activeTab === 'decisions' ? 'active' : ''}`}
            onClick={() => setActiveTab('decisions')}
          >
            Engineering Insights
          </button>
        </nav>

        <div className="about-body">
          {activeTab === 'about' && (
            <div className="animate-in">
              <section className="about-section">
                <h3>The Vision</h3>
                <p>
                  This project was conceived as a high-performance demonstration of modern React architecture. 
                  The goal was to move beyond static forms and create a truly <strong>interactive experience</strong> 
                  for defining complex AI entity profiles.
                </p>
              </section>

              <section className="about-section">
                <h3>Key Innovations</h3>
                <div className="innovation-grid">
                  <div className="innovation-card">
                    <h4>Flexible DnD Engine</h4>
                    <p>Powered by <code>@dnd-kit</code>, allowing for seamless cross-container transfers and sorting.</p>
                  </div>
                  <div className="innovation-card">
                    <h4>Atomic Design</h4>
                    <p>Components are broken down into atoms like <code>DraggableCard</code> and <code>DropZone</code> for maximum reusability.</p>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'decisions' && (
            <div className="animate-in">
              <section className="about-section">
                <h3>Engineering Decisions (In-Depth)</h3>
                <ul className="decisions-list-project">
                  <li>
                    <strong>Type-Safe DnD State</strong>
                    We leverage TypeScript to manage the complex <code>@dnd-kit</code> event data. Defining strict interfaces for <code>DragItem</code> types ensures that the canvas only accepts valid components, preventing runtime crashes.
                  </li>
                  <li>
                    <strong>Modular Architecture (MVVM)</strong>
                    By separating the "Model" (agent data) from the "ViewModel" (custom hooks like <code>useAgentData</code>), we kept the UI components focused purely on presentation and user interaction.
                  </li>
                  <li>
                    <strong>Native CSS Over Frameworks</strong>
                    To achieve the specific "Glassmorphism" aesthetic with zero runtime overhead, we used Vanilla CSS with custom properties for granular control over backdrop filters and gradients.
                  </li>
                  <li>
                    <strong>Performance Optimization</strong>
                    Implemented <code>useMemo</code> and <code>useCallback</code> for all item filtering and drag handlers. This prevents the entire Library from re-rendering every time an item is dragged over the Canvas.
                  </li>
                </ul>
              </section>
            </div>
          )}
        </div>

        <footer className="about-footer">
          <p>Built with ❤️ by Sabin Manandhar</p>
        </footer>
      </div>
    </div>
  );
};

export default AboutProjectModal;
