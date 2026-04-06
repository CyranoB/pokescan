import React, { CSSProperties } from 'react';
import { Rarity } from '@/data/cards';
import { cn } from '@/helpers/utils';

const RARITY_COLORS: Record<Rarity, { border: string; bg: string; text: string }> = {
  common: {
    border: '#9E9E9E',
    bg: '#F5F5F5',
    text: '#9E9E9E',
  },
  uncommon: {
    border: '#4CAF50',
    bg: '#F1FBF1',
    text: '#388E3C',
  },
  rare: {
    border: '#3B4CCA',
    bg: '#EFF1FB',
    text: '#3B4CCA',
  },
  'ultra-rare': {
    border: '#FFD700',
    bg: '#FFFBEA',
    text: '#B8860B',
  },
};

interface CardImagePlaceholderProps {
  name: string;
  rarity: Rarity;
  className?: string;
  style?: CSSProperties;
}

export function CardImagePlaceholder({ name, rarity, className, style }: CardImagePlaceholderProps) {
  const colors = RARITY_COLORS[rarity];
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-xl overflow-hidden relative',
        className
      )}
      style={{
        backgroundColor: colors.bg,
        border: `1px solid ${colors.border}`,
        borderLeftWidth: '5px',
        ...style,
      }}
    >
      {/* Pokéball watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ opacity: 0.07 }}
      >
        <svg viewBox="0 0 100 100" className="w-3/4 h-3/4">
          <circle cx="50" cy="50" r="48" fill="none" stroke={colors.border} strokeWidth="4" />
          <line x1="2" y1="50" x2="98" y2="50" stroke={colors.border} strokeWidth="4" />
          <circle cx="50" cy="50" r="10" fill="none" stroke={colors.border} strokeWidth="4" />
        </svg>
      </div>
      <span
        className="relative z-10 text-center px-2 font-bold leading-tight"
        style={{
          color: colors.text,
          fontSize: 'clamp(10px, 3vw, 14px)',
          fontFamily: 'Nunito, sans-serif',
          fontWeight: 800,
        }}
      >
        {name}
      </span>
    </div>
  );
}
