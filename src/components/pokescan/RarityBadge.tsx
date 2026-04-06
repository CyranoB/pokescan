import React from 'react';
import { Rarity } from '@/data/cards';

const RARITY_CONFIG: Record<Rarity, { bg: string; text: string; label: string }> = {
  common: {
    bg: '#9E9E9E',
    text: '#ffffff',
    label: 'Commune',
  },
  uncommon: {
    bg: '#4CAF50',
    text: '#ffffff',
    label: 'Peu commune',
  },
  rare: {
    bg: '#3B4CCA',
    text: '#ffffff',
    label: 'Rare',
  },
  'ultra-rare': {
    bg: '#FFD700',
    text: '#1A1A1A',
    label: 'Ultra-rare',
  },
};

interface RarityBadgeProps {
  rarity: Rarity;
}

export function RarityBadge({ rarity }: RarityBadgeProps) {
  const config = RARITY_CONFIG[rarity];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold"
      style={{
        backgroundColor: config.bg,
        color: config.text,
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: '0.02em',
      }}
    >
      {config.label}
    </span>
  );
}
