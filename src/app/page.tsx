'use client';

import React from 'react';
import Link from 'next/link';
import { AdBanner } from '@/components/pokescan/AdBanner';
import { useCollection } from '@/hooks/useCollection';
import { Zap, TrendingUp } from 'lucide-react';

export default function HomePage() {
  const { totalValue, totalCards, hydrated } = useCollection();
  const hasCards = totalCards > 0;

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#F5F5F5' }}>
      {/* Ad banner at top */}
      <AdBanner />

      {/* Hero section */}
      <div
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #E3350D 0%, #C42D0A 60%, #A82408 100%)',
          paddingTop: '40px',
          paddingBottom: '48px',
          paddingLeft: '24px',
          paddingRight: '24px',
        }}
      >
        {/* Background pokéballs */}
        <div
          className="absolute top-0 right-0 pointer-events-none"
          style={{ opacity: 0.08, transform: 'translate(30%, -20%)' }}
        >
          <svg viewBox="0 0 200 200" width="200" height="200">
            <circle cx="100" cy="100" r="96" fill="none" stroke="white" strokeWidth="8" />
            <line x1="4" y1="100" x2="196" y2="100" stroke="white" strokeWidth="8" />
            <circle cx="100" cy="100" r="22" fill="none" stroke="white" strokeWidth="8" />
          </svg>
        </div>
        <div
          className="absolute bottom-0 left-0 pointer-events-none"
          style={{ opacity: 0.06, transform: 'translate(-40%, 40%)' }}
        >
          <svg viewBox="0 0 200 200" width="180" height="180">
            <circle cx="100" cy="100" r="96" fill="none" stroke="white" strokeWidth="8" />
            <line x1="4" y1="100" x2="196" y2="100" stroke="white" strokeWidth="8" />
            <circle cx="100" cy="100" r="22" fill="none" stroke="white" strokeWidth="8" />
          </svg>
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                backgroundColor: '#FFCB05',
                width: '36px',
                height: '36px',
              }}
            >
              <Zap size={20} style={{ color: '#E3350D' }} strokeWidth={2.5} />
            </div>
            <h1
              className="font-black tracking-tight"
              style={{
                color: '#FFFFFF',
                fontSize: '32px',
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              PokéScan
            </h1>
          </div>
          <p
            className="font-semibold"
            style={{
              color: 'rgba(255,255,255,0.85)',
              fontSize: '15px',
              marginTop: '8px',
              letterSpacing: '0.01em',
            }}
          >
            Scannez. Collectionnez. Évaluez.
          </p>
        </div>
      </div>

      {/* CTA + collection summary */}
      <div className="px-4 pb-6" style={{ marginTop: '-20px' }}>
        {/* Scan CTA card */}
        <div
          className="rounded-2xl p-5 mb-4"
          style={{
            backgroundColor: '#FFFFFF',
            boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
          }}
        >
          <p
            className="font-semibold mb-4"
            style={{ color: '#6B6B6B', fontSize: '14px' }}
          >
            Identifiez une carte et découvrez sa valeur marchande instantanément.
          </p>
          <Link href="/scanner">
            <button
              className="w-full rounded-full font-black text-base flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
              style={{
                backgroundColor: '#FFCB05',
                color: '#1A1A1A',
                height: '52px',
                fontSize: '16px',
                fontWeight: 900,
                boxShadow: '0 4px 12px rgba(255,203,5,0.4)',
                border: 'none',
              }}
            >
              <Zap size={18} strokeWidth={3} />
              Scanner une carte
            </button>
          </Link>
        </div>

        {/* Collection summary — only shown when non-empty */}
        {hydrated && hasCards && (
          <div
            className="rounded-2xl p-5"
            style={{
              backgroundColor: '#FFFFFF',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <h2
                className="font-bold"
                style={{ color: '#1A1A1A', fontSize: '15px', fontWeight: 800 }}
              >
                Ma Collection
              </h2>
              <Link href="/collection">
                <span
                  className="text-sm font-bold"
                  style={{ color: '#3B4CCA', fontSize: '13px', fontWeight: 700 }}
                >
                  Voir tout →
                </span>
              </Link>
            </div>
            <div className="flex gap-3">
              <div
                className="flex-1 rounded-xl p-3 flex flex-col items-center"
                style={{ backgroundColor: '#EFF1FB' }}
              >
                <span
                  className="font-black"
                  style={{ color: '#3B4CCA', fontSize: '24px', fontWeight: 900, lineHeight: 1 }}
                >
                  {totalCards}
                </span>
                <span
                  className="font-semibold"
                  style={{ color: '#6B6B6B', fontSize: '12px', marginTop: '2px' }}
                >
                  {totalCards === 1 ? 'carte' : 'cartes'}
                </span>
              </div>
              <div
                className="flex-1 rounded-xl p-3 flex flex-col items-center"
                style={{ backgroundColor: '#FFF8E1' }}
              >
                <span
                  className="font-black flex items-center gap-0.5"
                  style={{ color: '#B8860B', fontSize: '20px', fontWeight: 900, lineHeight: 1 }}
                >
                  <TrendingUp size={16} strokeWidth={2.5} style={{ color: '#4CAF50' }} />
                  ${totalValue.toFixed(2)}
                </span>
                <span
                  className="font-semibold"
                  style={{ color: '#6B6B6B', fontSize: '12px', marginTop: '2px' }}
                >
                  valeur totale
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Quick nav links */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Link href="/collection">
            <div
              className="rounded-xl p-4 flex items-center gap-3 transition-transform active:scale-[0.97]"
              style={{
                backgroundColor: '#FFFFFF',
                boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
              }}
            >
              <div
                className="rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#EFF1FB', width: '36px', height: '36px' }}
              >
                <span style={{ fontSize: '18px' }}>📚</span>
              </div>
              <div>
                <p className="font-bold text-sm" style={{ color: '#1A1A1A', fontWeight: 800 }}>
                  Collection
                </p>
                <p className="text-xs" style={{ color: '#6B6B6B' }}>
                  Mes cartes
                </p>
              </div>
            </div>
          </Link>
          <Link href="/recherche">
            <div
              className="rounded-xl p-4 flex items-center gap-3 transition-transform active:scale-[0.97]"
              style={{
                backgroundColor: '#FFFFFF',
                boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
              }}
            >
              <div
                className="rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#FFF5E8', width: '36px', height: '36px' }}
              >
                <span style={{ fontSize: '18px' }}>🔍</span>
              </div>
              <div>
                <p className="font-bold text-sm" style={{ color: '#1A1A1A', fontWeight: 800 }}>
                  Recherche
                </p>
                <p className="text-xs" style={{ color: '#6B6B6B' }}>
                  Parcourir
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
