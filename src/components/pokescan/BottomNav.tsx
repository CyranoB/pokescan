'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ScanLine, BookOpen, Search } from 'lucide-react';
import { cn } from '@/helpers/utils';

const tabs = [
  { href: '/', label: 'Accueil', Icon: Home },
  { href: '/scan', label: 'Scanner', Icon: ScanLine },
  { href: '/collection', label: 'Collection', Icon: BookOpen },
  { href: '/recherche', label: 'Rechercher', Icon: Search },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50"
      style={{
        backgroundColor: '#1A1F3C',
        boxShadow: '0 -2px 12px rgba(0,0,0,0.15)',
      }}
      aria-label="Navigation principale"
    >
      <div className="max-w-[480px] mx-auto flex">
        {tabs.map(({ href, label, Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex-1 flex flex-col items-center justify-center py-2 min-h-[56px] transition-all duration-200 ease-out',
                isActive
                  ? 'border-t-2 border-[#FFCB05]'
                  : 'border-t-2 border-transparent'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 2}
                style={{ color: isActive ? '#FFCB05' : '#9CA3AF' }}
              />
              <span
                className="text-[10px] font-semibold mt-0.5 leading-none"
                style={{ color: isActive ? '#FFCB05' : '#9CA3AF' }}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
