import React from 'react';

export default function GrainOverlay() {
  const noiseSvgUrl = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E`;

  return (
    <div
      id="grain-overlay"
      className="absolute inset-0 pointer-events-none select-none z-[50]"
      style={{
        backgroundImage: `url("${noiseSvgUrl}")`,
        backgroundSize: '200px 200px',
        backgroundRepeat: 'repeat',
        opacity: 0.4,
      }}
    />
  );
}
