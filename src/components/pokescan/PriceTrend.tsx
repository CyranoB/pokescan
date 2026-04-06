import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Trend } from '@/data/cards';

interface PriceTrendProps {
  trend: Trend;
}

const TREND_CONFIG = {
  up: {
    icon: TrendingUp,
    color: '#4CAF50',
    label: 'Hausse',
  },
  down: {
    icon: TrendingDown,
    color: '#E3350D',
    label: 'Baisse',
  },
  stable: {
    icon: Minus,
    color: '#9E9E9E',
    label: 'Stable',
  },
};

export function PriceTrend({ trend }: PriceTrendProps) {
  const config = TREND_CONFIG[trend];
  const Icon = config.icon;
  return (
    <span
      className="inline-flex items-center gap-1 text-xs font-semibold"
      style={{ color: config.color }}
      title={config.label}
    >
      <Icon size={14} strokeWidth={2.5} />
      <span>{config.label}</span>
    </span>
  );
}
