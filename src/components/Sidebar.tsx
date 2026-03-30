import React from 'react';
import './Sidebar.css';

const navItems = [
  { id: 'agents', label: 'My Agents', icon: '🤖', active: true },
  { id: 'kb', label: 'Knowledge Base', icon: '📚' },
  { id: 'api', label: 'API Keys', icon: '🔑' },
  { id: 'team', label: 'Team Access', icon: '👥' },
  { id: 'billing', label: 'Billing', icon: '💳' },
];

const footerItems = [
  { id: 'docs', label: 'Documentation', icon: '📄' },
  { id: 'support', label: 'Support', icon: '💬' },
];

interface SidebarProps {
  activeView: string;
  onNavigate: (view: 'list' | 'create') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">C</div>
        <div>
          <h1 className="logo-text">Cognitive Architect</h1>
          <span className="version-text">v2.4.0-pro</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <button 
                onClick={() => onNavigate(item.id as any)} 
                className={`nav-link ${activeView === item.id ? 'active' : ''}`}
                style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <ul>
          {footerItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="nav-link footer-link">
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};
