import { PokemonCard } from '@/data/cards';
import { cn } from '@/helpers/utils';

interface RarityBadgeProps {
  rarity: PokemonCard['rarity'];
  className?: string;
}

const rarityConfig: Record<PokemonCard['rarity'], { color: string; label: string }> = {
  common: { color: '#9E9E9E', label: 'Commun' },
  uncommon: { color: '#4CAF50', label: 'Peu commun' },
  rare: { color: '#3B4CCA', label: 'Rare' },
  'ultra-rare': { color: '#F9A825', label: 'Ultra Rare' },
};

export function RarityBadge({ rarity, className }: RarityBadgeProps) {
  const { color, label } = rarityConfig[rarity];

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold text-white',
        className
      )}
      style={{ backgroundColor: color }}
    >
      {label}
    </span>
  );
}
