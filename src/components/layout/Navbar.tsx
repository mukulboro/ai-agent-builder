import { useState, useRef, useEffect } from 'react';
import { Cpu, Bell, LogOut, ChevronDown, FileText, User, ZoomIn, ZoomOut, Maximize, Menu } from 'lucide-react';

interface NavbarProps {
  zoomLevel: number;
  setZoomLevel: (zoom: number | ((prev: number) => number)) => void;
  isSidebarOpen: { left: boolean; right: boolean };
  setIsSidebarOpen: (open: { left: boolean; right: boolean } | ((prev: { left: boolean; right: boolean }) => { left: boolean; right: boolean })) => void;
}

export function Navbar({ zoomLevel, setZoomLevel, isSidebarOpen, setIsSidebarOpen }: NavbarProps) {
  const tabs = ['Dashboard', 'Agents', 'Library', 'Settings'];
  const activeTab = 'Agents';
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="liquid-glass-panel" style={{
      height: '64px',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      background: 'rgba(5, 5, 10, 0.6)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 32px',
      justifyContent: 'space-between',
      zIndex: 100,
      borderRadius: 0
    }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button 
          className="mobile-only-btn"
          onClick={() => setIsSidebarOpen(prev => ({ ...prev, left: !prev.left }))}
          style={{
            background: 'transparent',
            border: 'none',
            color: isSidebarOpen.left ? 'var(--accent-cyan)' : 'white',
            padding: '8px',
            borderRadius: '8px',
            display: 'none', 
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <Menu size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #00f0ff 0%, #be58ff 100%)',
            padding: '6px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            boxShadow: '0 0 15px rgba(0, 240, 255, 0.3)'
          }}>
            <Cpu size={18} color="#000" />
          </div>
          <span style={{ fontSize: '15px', fontWeight: 800, color: '#fff', letterSpacing: '1.5px', fontFamily: 'Outfit, sans-serif' }}>VIVA AI</span>
        </div>
      </div>

      {/* 2. Middle Section: Centered Navigation */}
      <nav style={{ display: 'flex', gap: '40px', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
        {tabs.map(tab => (
          <div
            key={tab}
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: tab === activeTab ? '#fff' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              position: 'relative',
              transition: 'color 0.2s',
              letterSpacing: '0.5px'
            }}
          >
            {tab}
            {tab === activeTab && (
              <div style={{
                position: 'absolute',
                bottom: '-22px',
                left: 0,
                right: 0,
                height: '2px',
                background: 'var(--accent-cyan)',
                boxShadow: '0 0 15px var(--accent-cyan)'
              }} />
            )}
          </div>
        ))}
      </nav>

      {/* 3. Right Section: Zoom Controls & Profile */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '16px' }}>
        
        {/* Zoom Controls */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          background: 'rgba(255,255,255,0.03)', 
          padding: '2px', 
          borderRadius: '10px',
          border: '1px solid rgba(255,255,255,0.06)',
          marginRight: '8px'
        }}>
          <button 
            onClick={() => setZoomLevel(prev => Math.max(0.5, prev - 0.1))}
            title="Zoom Out"
            style={{ background: 'transparent', border: 'none', padding: '6px', color: 'rgba(255,255,255,0.5)', display: 'flex', borderRadius: '8px' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#fff'}
            onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
          >
            <ZoomOut size={16} />
          </button>
          <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-cyan)', width: '38px', textAlign: 'center', fontFamily: 'monospace' }}>
            {Math.round(zoomLevel * 100)}%
          </div>
          <button 
            onClick={() => setZoomLevel(prev => Math.min(2, prev + 0.1))}
            title="Zoom In"
            style={{ background: 'transparent', border: 'none', padding: '6px', color: 'rgba(255,255,255,0.5)', display: 'flex', borderRadius: '8px' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#fff'}
            onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
          >
            <ZoomIn size={16} />
          </button>
          <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)', margin: '0 4px' }} />
          <button 
            onClick={() => setZoomLevel(1)}
            title="Reset Zoom"
            style={{ background: 'transparent', border: 'none', padding: '6px', color: 'rgba(255,255,255,0.5)', display: 'flex', borderRadius: '8px' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#fff'}
            onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
          >
            <Maximize size={16} />
          </button>
        </div>

        {/* Notifications */}
        <div style={{ color: 'rgba(255,255,255,0.4)', position: 'relative', cursor: 'pointer' }}>
          <Bell size={18} />
          <div style={{
            position: 'absolute',
            top: '-2px',
            right: '-2px',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--accent-cyan)',
            border: '2px solid #05050a'
          }} />
        </div>

        {/* User Profile Dropdown Container */}
        <div 
          ref={dropdownRef}
          style={{ 
            position: 'relative',
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            paddingLeft: '20px', 
            borderLeft: '1px solid rgba(255,255,255,0.1)',
            cursor: 'pointer'
          }}
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--accent-cyan)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            KS
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>Karuna</span>
            <ChevronDown 
              size={14} 
              color="rgba(255,255,255,0.4)" 
              style={{ transform: showDropdown ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
            />
          </div>

          {/* Dropdown Menu */}
          {showDropdown && (
            <div 
              className="liquid-glass-panel"
              style={{
                position: 'absolute',
                top: '48px',
                right: 0,
                width: '180px',
                padding: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(10, 11, 16, 0.95)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                animation: 'slideUp 0.2s ease-out'
              }}
            >
              <div 
                className="dropdown-item"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  padding: '10px 12px', 
                  borderRadius: '8px',
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '12px',
                  transition: 'background 0.2s, color 0.2s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#fff'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
              >
                <User size={14} /> My Profile
              </div>

              <a 
                href="/Karuna_Shrestha_CV.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="dropdown-item"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  padding: '10px 12px', 
                  borderRadius: '8px',
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '12px',
                  textDecoration: 'none',
                  transition: 'background 0.2s, color 0.2s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#fff'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
              >
                <FileText size={14} /> View CV
              </a>

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '4px 0' }} />

              <div 
                className="dropdown-item"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  padding: '10px 12px', 
                  borderRadius: '8px',
                  color: 'rgba(255,90,90,0.7)',
                  fontSize: '12px',
                  transition: 'background 0.2s, color 0.2s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,90,90,0.05)'; e.currentTarget.style.color = '#ff5a5a'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,90,90,0.7)'; }}
              >
                <LogOut size={14} /> Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
