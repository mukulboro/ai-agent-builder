import { useState, useEffect } from 'react';

export function useNavigation() {
  const [activeFocusArea, setActiveFocusArea] = useState<'left' | 'canvas' | 'right' | null>(null);
  const [leftSelectedIndex, setLeftSelectedIndex] = useState<number>(-1);
  const [rightSelectedIndex, setRightSelectedIndex] = useState<number>(-1);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState({ left: false, right: false });

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const isTyping = document.activeElement instanceof HTMLInputElement || 
                       document.activeElement instanceof HTMLTextAreaElement ||
                       (document.activeElement as HTMLElement)?.isContentEditable;

      if (e.key === 'Tab' && !isTyping) {
        setActiveFocusArea(prev => {
          let next: 'left' | 'canvas' | 'right';
          if (!prev || prev === 'right') next = 'left';
          else if (prev === 'left') next = 'canvas';
          else next = 'right';

          if (next === 'left') setLeftSelectedIndex(0);
          if (next === 'right') setRightSelectedIndex(0);
          
          return next;
        });
      }
    };

    const handleGlobalMouseDown = () => {
      setLeftSelectedIndex(-1);
      setRightSelectedIndex(-1);
      setActiveFocusArea(null);
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    window.addEventListener('mousedown', handleGlobalMouseDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
      window.removeEventListener('mousedown', handleGlobalMouseDown);
    };
  }, []);

  return {
    activeFocusArea, setActiveFocusArea,
    leftSelectedIndex, setLeftSelectedIndex,
    rightSelectedIndex, setRightSelectedIndex,
    zoomLevel, setZoomLevel,
    isSidebarOpen, setIsSidebarOpen
  };
}
