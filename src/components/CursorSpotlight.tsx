import React, { useEffect, useState } from 'react';

export function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -400, y: -400 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 hidden transition-opacity duration-300 lg:block"
      style={{
        background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, rgba(59,130,246,0.06), transparent 70%)`
      }} />);


}