'use client';

import Link from 'next/link';
import { ScanLine, ChevronRight } from 'lucide-react';
import { AdBanner } from '@/components/pokescan/AdBanner';
import { CardImage } from '@/components/pokescan/CardImage';
import { PriceTrend } from '@/components/pokescan/PriceTrend';
import { useCollection } from '@/hooks/useCollection';

export default function HomePage() {
  const { collectionArray, totalValue, cardCount, hydrated } = useCollection();
  const recentCards = collectionArray.slice(0, 3);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F5F7' }}>
      {/* Ad Banner */}
      <div className="px-4 pt-4">
        <AdBanner />
      </div>

      {/* Hero Section */}
      <div
        className="mx-4 mt-4 rounded-[20px] px-6 py-8 text-center overflow-hidden relative"
        style={{
          background: 'linear-gradient(145deg, #1A1F3C 0%, #2D3561 100%)',
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-10"
          style={{ backgroundColor: '#FFCB05' }}
        />
        <div
          className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-10"
          style={{ backgroundColor: '#E3350D' }}
        />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: '#E3350D' }}
            >
              <ScanLine size={20} color="#FFCB05" strokeWidth={2.5} />
            </div>
            <h1
              className="text-3xl font-black tracking-tight"
              style={{ color: '#FFCB05' }}
            >
              PokéScan
            </h1>
          </div>
          <p
            className="text-sm font-semibold mt-2 mb-6"
            style={{ color: 'rgba(255,255,255,0.7)' }}
          >
            Scannez. Collectionnez. Évaluez.
          </p>

          {/* CTA Button */}
          <Link
            href="/scan"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-base transition-all duration-200 active:scale-95"
            style={{
              backgroundColor: '#E3350D',
              color: '#FFFFFF',
              boxShadow: '0 4px 16px rgba(227, 53, 13, 0.4)',
            }}
          >
            <ScanLine size={18} strokeWidth={2.5} />
            Scanner une carte
          </Link>
        </div>
      </div>

      {/* Collection Summary */}
      {hydrated && (
        <div className="px-4 mt-4">
          {cardCount > 0 ? (
            <div
              className="rounded-[16px] p-4"
              style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
            >
              <div className="flex items-center justify-between mb-3">
                <h2
                  className="text-base font-bold"
                  style={{ color: '#1A1F3C' }}
                >
                  Ma collection
                </h2>
                <Link
                  href="/collection"
                  className="flex items-center gap-0.5 text-sm font-semibold"
                  style={{ color: '#3B4CCA' }}
                >
                  Tout voir <ChevronRight size={14} />
                </Link>
              </div>

              {/* Stats row */}
              <div className="flex gap-3 mb-4">
                <div
                  className="flex-1 rounded-xl p-3 text-center"
                  style={{ backgroundColor: '#F5F5F7' }}
                >
                  <div
                    className="text-2xl font-black"
                    style={{ color: '#1A1F3C' }}
                  >
                    {cardCount}
                  </div>
                  <div
                    className="text-xs font-semibold mt-0.5"
                    style={{ color: '#6B7280' }}
                  >
                    cartes
                  </div>
                </div>
                <div
                  className="flex-1 rounded-xl p-3 text-center"
                  style={{ backgroundColor: '#1A1F3C' }}
                >
                  <div
                    className="text-xl font-black"
                    style={{ color: '#FFCB05' }}
                  >
                    ${totalValue.toFixed(2)}
                  </div>
                  <div
                    className="text-xs font-semibold mt-0.5"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    valeur totale
                  </div>
                </div>
              </div>

              {/* Recent cards */}
              {recentCards.length > 0 && (
                <div>
                  <p
                    className="text-xs font-semibold mb-2"
                    style={{ color: '#6B7280' }}
                  >
                    Cartes récentes
                  </p>
                  <div className="flex gap-2">
                    {recentCards.map(({ card }) => (
                      <Link key={card.id} href={`/carte/${card.id}`} className="flex flex-col items-center gap-1">
                        <CardImage card={card} size="sm" />
                        <span
                          className="text-[9px] font-bold text-center leading-tight max-w-[48px] truncate"
                          style={{ color: '#1A1F3C' }}
                        >
                          ${card.price.toFixed(2)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div
              className="rounded-[16px] p-6 text-center"
              style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
            >
              <div className="text-3xl mb-2">🃏</div>
              <p
                className="text-sm font-bold mb-1"
                style={{ color: '#1A1F3C' }}
              >
                Commencez à scanner !
              </p>
              <p
                className="text-xs"
                style={{ color: '#6B7280' }}
              >
                Scannez votre première carte pour démarrer votre collection.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Quick links */}
      <div className="px-4 mt-4 grid grid-cols-2 gap-3 pb-4">
        <Link
          href="/recherche"
          className="rounded-[16px] p-4 flex flex-col gap-2 transition-all duration-200 active:scale-95"
          style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
        >
          <span className="text-2xl">🔍</span>
          <div>
            <p className="text-sm font-bold" style={{ color: '#1A1F3C' }}>
              Parcourir
            </p>
            <p className="text-xs" style={{ color: '#6B7280' }}>
              Toutes les cartes
            </p>
          </div>
        </Link>
        <Link
          href="/collection"
          className="rounded-[16px] p-4 flex flex-col gap-2 transition-all duration-200 active:scale-95"
          style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
        >
          <span className="text-2xl">📚</span>
          <div>
            <p className="text-sm font-bold" style={{ color: '#1A1F3C' }}>
              Ma collection
            </p>
            <p className="text-xs" style={{ color: '#6B7280' }}>
              {hydrated && cardCount > 0 ? `${cardCount} carte${cardCount > 1 ? 's' : ''}` : 'Vide pour l\'instant'}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
