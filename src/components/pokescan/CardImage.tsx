import { cn } from '@/helpers/utils';
import { PokemonCard } from '@/data/cards';

type CardSize = 'sm' | 'md' | 'lg';

interface CardImageProps {
  card: PokemonCard;
  size?: CardSize;
  className?: string;
}

const sizeStyles: Record<CardSize, { container: string; text: string }> = {
  sm: { container: 'w-12 h-16', text: 'text-[7px]' },
  md: { container: 'w-24 h-32', text: 'text-xs' },
  lg: { container: 'w-48 h-64', text: 'text-sm' },
};

export function CardImage({ card, size = 'md', className }: CardImageProps) {
  const { container, text } = sizeStyles[size];

  return (
    <div
      className={cn(
        'relative flex-shrink-0 flex items-center justify-center rounded-card overflow-hidden',
        container,
        className
      )}
      style={{
        backgroundColor: card.color,
        boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.2), 0 2px 8px rgba(0,0,0,0.20)',
      }}
    >
      {/* Card art gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)',
        }}
      />
      {/* Card name */}
      <span
        className={cn(
          'relative z-10 font-bold text-white text-center leading-tight px-1',
          text
        )}
        style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}
      >
        {card.name}
      </span>
    </div>
  );
}
