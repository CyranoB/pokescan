import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { PokemonCard } from '@/data/cards';
import { cn } from '@/helpers/utils';

interface PriceTrendProps {
  trend: PokemonCard['trend'];
  className?: string;
}

const trendConfig = {
  up: { Icon: TrendingUp, color: '#22C55E', label: 'En hausse' },
  down: { Icon: TrendingDown, color: '#EF4444', label: 'En baisse' },
  stable: { Icon: Minus, color: '#9E9E9E', label: 'Stable' },
};

export function PriceTrend({ trend, className }: PriceTrendProps) {
  const { Icon, color, label } = trendConfig[trend];

  return (
    <span
      className={cn('inline-flex items-center gap-0.5', className)}
      title={label}
      aria-label={label}
    >
      <Icon size={16} style={{ color }} strokeWidth={2.5} />
    </span>
  );
}
