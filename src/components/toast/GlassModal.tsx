import React from 'react';

interface Props {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function GlassModal({ title, isOpen, onClose, children }: Props) {
  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1500,
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(8px)',
        cursor: 'pointer'
      }}
      onClick={onClose}
    >
      <div 
        className="liquid-glass-panel" 
        style={{
          padding: '32px',
          width: '100%',
          maxWidth: '400px',
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          background: 'rgba(10, 11, 16, 0.98)',
          boxShadow: '0 20px 80px rgba(0,0,0,0.8)',
          cursor: 'default',
          animation: 'slideUp 0.3s cubic-bezier(0.19, 1, 0.22, 1)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ textAlign: 'center', width: '100%' }}>
          <h3 style={{ 
            fontSize: '18px', 
            color: '#fff', 
            margin: '0 0 12px 0', 
            fontWeight: 800, 
            letterSpacing: '1px',
            textTransform: 'uppercase',
            fontFamily: 'Outfit, sans-serif'
          }}>
            {title}
          </h3>
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', marginBottom: '20px' }} />
          {children}
        </div>
      </div>
    </div>
  );
}
