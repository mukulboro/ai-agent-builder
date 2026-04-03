import type { ReactNode } from 'react';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div style={{ 
      display: 'flex', 
      flex: 1, 
      overflow: 'hidden',
      padding: '12px',
      gap: '10px',
      backgroundColor: '#020305',
      backgroundImage: 'radial-gradient(circle at -10% 40%, rgba(0, 240, 255, 0.15), transparent 45%), radial-gradient(circle at 110% 30%, rgba(190, 88, 255, 0.15), transparent 45%), radial-gradient(circle at 50% 120%, rgba(0, 100, 255, 0.1), transparent 50%)'
    }}>
      {children}
    </div>
  );
}

interface MainContentProps {
  children: ReactNode;
  activeFocusArea: 'left' | 'canvas' | 'right' | null;
}

export function MainContent({ children, activeFocusArea }: MainContentProps) {
  return (
    <div 
      style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        boxShadow: activeFocusArea === 'canvas' ? 'inset 0 0 40px rgba(0, 240, 255, 0.1)' : 'none',
        transition: 'box-shadow 0.3s',
        position: 'relative'
      }} 
      className="liquid-glass-panel"
    >
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.05) 1.5px, transparent 1.5px)', 
        backgroundSize: '24px 24px', 
        pointerEvents: 'none', 
        zIndex: 0 
      }}></div>
      
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        display: 'flex', 
        flexDirection: 'column', 
        zIndex: 1 
      }} className="custom-scroll">
        {children}
      </div>
    </div>
  );
}
