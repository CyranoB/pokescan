import { cn } from '@/helpers/utils';

interface AdBannerProps {
  className?: string;
}

export function AdBanner({ className }: AdBannerProps) {
  return (
    <div
      className={cn(
        'w-full h-14 flex items-center justify-center rounded-lg',
        className
      )}
      style={{ backgroundColor: '#E0E0E0' }}
      role="complementary"
      aria-label="Publicité"
    >
      <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: '#6B7280' }}>
        Publicité
      </span>
    </div>
  );
}
