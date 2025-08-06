import { useState, useEffect } from 'react';

export function useResponsiveLayout() {
  const [isMobile, setIsMobile] = useState(false);
  const [panelSize, setPanelSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const mobile = width < 768;
      
      setIsMobile(mobile);
      
      if (mobile) {
        // Stacked layout for mobile
        const panelWidth = width - 40; // 20px padding on each side
        const panelHeight = (height - 120) / 2; // Account for toolbars and spacing
        setPanelSize({ width: panelWidth, height: panelHeight });
      } else {
        // Side-by-side layout for desktop
        const panelWidth = (width - 60) / 2; // 20px padding + 20px gap
        const panelHeight = height - 80; // Account for toolbars
        setPanelSize({ width: panelWidth, height: panelHeight });
      }
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    
    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  return { isMobile, panelSize };
} 