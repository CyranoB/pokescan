'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { MOCK_CARDS } from '@/data/cards';
import { CardImagePlaceholder } from '@/components/pokescan/CardImagePlaceholder';
import { RarityBadge } from '@/components/pokescan/RarityBadge';
import { PriceTrend } from '@/components/pokescan/PriceTrend';
import { Search } from 'lucide-react';

export default function RecherchePage() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const results = useMemo(() => {
    if (!query.trim()) return MOCK_CARDS;
    const q = query.toLowerCase();
    return MOCK_CARDS.filter((c) => c.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#F5F5F5' }}>
      {/* Header */}
      <div
        className="px-4 pt-12 pb-5"
        style={{ backgroundColor: '#E3350D' }}
      >
        <h1
          className="font-black"
          style={{ color: '#FFFFFF', fontSize: '24px', fontWeight: 900, marginBottom: '12px' }}
        >
          Recherche
        </h1>
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            size={18}
            style={{ color: '#9E9E9E' }}
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher par nom…"
            className="pl-10 h-12 rounded-xl text-base border-2 border-white/30 bg-white/95"
            style={{
              fontSize: '16px',
              fontWeight: 500,
              fontFamily: 'Nunito, sans-serif',
            }}
            autoFocus
          />
        </div>
      </div>

      <div className="px-4 pt-3">
        <p
          style={{
            color: '#6B6B6B',
            fontSize: '12px',
            fontWeight: 600,
            marginBottom: '8px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {results.length} {results.length === 1 ? 'carte trouvée' : 'cartes trouvées'}
        </p>

        {results.length === 0 ? (
          <div className="flex flex-col items-center py-12 gap-3">
            <span style={{ fontSize: '40px' }}>🔍</span>
            <p
              className="font-semibold text-center"
              style={{ color: '#6B6B6B', fontSize: '15px' }}
            >
              Aucune carte trouvée pour &ldquo;{query}&rdquo;
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2 pb-4">
            {results.map((card) => (
              <button
                key={card.id}
                onClick={() => router.push(`/carte/${card.id}`)}
                className="w-full text-left rounded-xl flex items-center gap-3 p-3 transition-transform active:scale-[0.98]"
                style={{
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <CardImagePlaceholder
                  name={card.name}
                  rarity={card.rarity}
                  className="flex-shrink-0"
                  style={{ width: '48px', height: '64px' }}
                />
                <div className="flex-1 min-w-0">
                  <p
                    className="font-bold truncate"
                    style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: 800 }}
                  >
                    {card.name}
                  </p>
                  <p
                    className="text-xs truncate"
                    style={{ color: '#6B6B6B', marginTop: '1px' }}
                  >
                    {card.set}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <RarityBadge rarity={card.rarity} />
                    <PriceTrend trend={card.trend} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p
                    className="font-black"
                    style={{ color: '#1A1A1A', fontSize: '15px', fontWeight: 900 }}
                  >
                    ${card.price.toFixed(2)}
                  </p>
                  <p style={{ color: '#9E9E9E', fontSize: '11px' }}>USD</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
