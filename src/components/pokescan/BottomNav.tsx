'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Scan, BookOpen, Search } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Accueil', icon: Home },
  { href: '/scanner', label: 'Scanner', icon: Scan },
  { href: '/collection', label: 'Collection', icon: BookOpen },
  { href: '/recherche', label: 'Recherche', icon: Search },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-1/2 w-full max-w-[480px] -translate-x-1/2 z-50 bg-white border-t border-gray-200"
      style={{
        boxShadow: '0 -2px 12px rgba(0,0,0,0.08)',
      }}
    >
      <div className="flex">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors"
              style={{
                minHeight: '56px',
                color: isActive ? '#3B4CCA' : '#6B6B6B',
                paddingTop: '8px',
                paddingBottom: '8px',
              }}
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 2}
                style={{ color: isActive ? '#3B4CCA' : '#9E9E9E' }}
              />
              <span
                className="text-center"
                style={{
                  fontSize: '10px',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#3B4CCA' : '#6B6B6B',
                  lineHeight: 1.2,
                }}
              >
                {label}
              </span>
              {isActive && (
                <span
                  className="absolute top-0 rounded-full"
                  style={{
                    width: '24px',
                    height: '3px',
                    backgroundColor: '#3B4CCA',
                    marginTop: '-1px',
                  }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
