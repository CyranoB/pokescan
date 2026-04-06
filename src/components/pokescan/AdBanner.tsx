import React from 'react';

export function AdBanner() {
  return (
    <div
      className="w-full flex items-center justify-center"
      style={{
        backgroundColor: '#E0E0E0',
        height: '48px',
        minHeight: '48px',
      }}
    >
      <span
        className="text-sm select-none"
        style={{ color: '#6B6B6B' }}
      >
        Publicité
      </span>
    </div>
  );
}
