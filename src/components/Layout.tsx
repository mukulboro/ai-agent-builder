import React from 'react';
import './Layout.css';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
  preview?: React.ReactNode;
  activeView: 'agents' | 'create' | 'kb' | 'api' | 'team' | 'billing';
  onNavigate: (view: any) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, preview, activeView, onNavigate }) => {
  const getBreadcrumb = () => {
    switch(activeView) {
      case 'agents': return { root: 'My Agents', current: 'Dashboard' };
      case 'create': return { root: 'Agent Architect', current: 'Create New Agent' };
      case 'kb': return { root: 'Database', current: 'Knowledge Base' };
      case 'api': return { root: 'Connectivity', current: 'API Keys' };
      case 'team': return { root: 'Collaboration', current: 'Team Access' };
      case 'billing': return { root: 'Account', current: 'Billing' };
      default: return { root: 'My Agents', current: 'Dashboard' };
    }
  };

  const { root, current } = getBreadcrumb();

  return (
    <div className="layout-root">
      <Sidebar activeView={activeView} onNavigate={onNavigate as any} />
      <main className="main-content">
        <header className="top-nav">
          <div className="breadcrumbs">
            <span>{root}</span>
            <span className="separator">›</span>
            <span className="current">{current}</span>
          </div>
          <div className="top-nav-actions">
            <button className="icon-btn">🔔</button>
            <button className="icon-btn">⚙️</button>
            <div className="user-avatar">AD</div>
          </div>
        </header>

        <div className="content-grid">
          <div className="builder-canvas">
            {children}
          </div>
          <aside className="preview-sidebar">
            {preview}
          </aside>
        </div>
      </main>
    </div>
  );
};
