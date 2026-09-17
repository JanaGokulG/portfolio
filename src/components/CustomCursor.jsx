import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const cur = cursorRef.current;
    const ring = ringRef.current;
    if (!cur || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let animFrameId = null;

    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;

      cur.style.left = `${mx}px`;
      cur.style.top = `${my}px`;

      document.documentElement.style.setProperty('--mouse-x', `${mx}px`);
      document.documentElement.style.setProperty('--mouse-y', `${my}px`);
    };

    const animRing = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      animFrameId = requestAnimationFrame(animRing);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animFrameId = requestAnimationFrame(animRing);

    // Magnetic cursor hover effects
    const attachHoverHandlers = () => {
      const targets = document.querySelectorAll('a, button, .filter-tab, .terminal-btn, .contact-copy-btn');
      targets.forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    const handleMouseEnter = () => {
      if (!cur || !ring) return;
      cur.style.width = '24px';
      cur.style.height = '24px';
      cur.style.background = 'transparent';
      cur.style.border = '1.5px solid var(--accent2)';
      cur.style.boxShadow = 'none';

      ring.style.width = '52px';
      ring.style.height = '52px';
      ring.style.borderColor = 'var(--accent3)';
    };

    const handleMouseLeave = () => {
      if (!cur || !ring) return;
      cur.style.width = '8px';
      cur.style.height = '8px';
      cur.style.background = 'var(--accent2)';
      cur.style.border = 'none';
      cur.style.boxShadow = '0 0 10px var(--accent2)';

      ring.style.width = '38px';
      ring.style.height = '38px';
      ring.style.borderColor = 'var(--accent)';
    };

    const hoverTimeout = setTimeout(attachHoverHandlers, 500);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animFrameId) cancelAnimationFrame(animFrameId);
      clearTimeout(hoverTimeout);
      const targets = document.querySelectorAll('a, button, .filter-tab, .terminal-btn, .contact-copy-btn');
      targets.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={cursorRef}></div>
      <div id="cursor-ring" ref={ringRef}></div>
    </>
  );
}
