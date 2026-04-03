import React, { useEffect } from 'react';

interface Props {
  message: string;
  type: 'success' | 'info' | 'error';
  onClose: () => void;
}

export function GlassToast({ message, type, onClose }: Props) {
  useEffect(() => {
    // Auto-close after 3s but also supports manual click-to-dismiss
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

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
        zIndex: 2000,
        background: 'rgba(0,0,0,0.2)',
        backdropFilter: 'blur(2px)',
        cursor: 'pointer'
      }}
      onClick={onClose}
    >
      <div 
        className="liquid-glass-panel" 
        style={{
          padding: '20px 40px',
          borderRadius: '20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          border: `1px solid ${type === 'success' ? 'rgba(0, 240, 255, 0.4)' : type === 'error' ? 'rgba(255, 90, 90, 0.4)' : 'rgba(255, 255, 255, 0.2)'}`,
          background: 'rgba(5, 5, 10, 0.95)',
          boxShadow: `0 20px 60px rgba(0,0,0,0.8), 0 0 40px ${type === 'success' ? 'rgba(0, 240, 255, 0.2)' : type === 'error' ? 'rgba(255, 90, 90, 0.2)' : 'transparent'}`,
          pointerEvents: 'auto',
          cursor: 'default',
          animation: 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          background: type === 'success' ? 'var(--accent-cyan)' : type === 'error' ? '#ff5a5a' : '#fff',
          boxShadow: type === 'success' ? '0 0 15px var(--accent-cyan)' : type === 'error' ? '0 0 15px #ff5a5a' : 'none'
        }} />
        <span style={{ 
          fontSize: '15px', 
          color: '#fff', 
          fontWeight: 700, 
          letterSpacing: '0.5px', 
          textAlign: 'center',
          textTransform: 'uppercase'
        }}>{message}</span>
      </div>
    </div>
  );
}
