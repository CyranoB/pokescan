'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ScanLine } from 'lucide-react';
import { CARDS } from '@/data/cards';
import { CardImage } from '@/components/pokescan/CardImage';
import { RarityBadge } from '@/components/pokescan/RarityBadge';
import { PriceTrend } from '@/components/pokescan/PriceTrend';

export default function ScanPage() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const filtered = query.trim()
    ? CARDS.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase().trim())
      )
    : CARDS;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F5F7' }}>
      {/* Header */}
      <div
        className="px-4 pt-6 pb-4"
        style={{ backgroundColor: '#1A1F3C' }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: '#E3350D' }}
          >
            <ScanLine size={16} color="#FFCB05" strokeWidth={2.5} />
          </div>
          <h1
            className="text-xl font-black"
            style={{ color: '#FFFFFF' }}
          >
            Scanner une carte
          </h1>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: '#6B7280' }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Recherchez une carte..."
            className="w-full pl-9 pr-4 py-3 rounded-[12px] text-sm font-semibold outline-none"
            style={{
              backgroundColor: '#FFFFFF',
              color: '#1A1F3C',
              border: 'none',
            }}
            autoFocus
          />
        </div>
      </div>

      {/* Results */}
      <div className="px-4 pt-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-4xl mb-3">🔍</div>
            <p
              className="text-base font-bold"
              style={{ color: '#1A1F3C' }}
            >
              Aucun résultat
            </p>
            <p
              className="text-sm mt-1"
              style={{ color: '#6B7280' }}
            >
              Essayez un autre nom de carte
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <p
              className="text-xs font-semibold mb-1"
              style={{ color: '#6B7280' }}
            >
              {filtered.length} carte{filtered.length > 1 ? 's' : ''} trouvée{filtered.length > 1 ? 's' : ''}
            </p>
            {filtered.map((card) => (
              <button
                key={card.id}
                onClick={() => router.push(`/carte/${card.id}`)}
                className="w-full flex items-center gap-3 p-3 rounded-[12px] text-left transition-all duration-200 active:scale-[0.98]"
                style={{
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                }}
              >
                <CardImage card={card} size="sm" />
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-bold truncate"
                    style={{ color: '#1A1F3C' }}
                  >
                    {card.name}
                  </p>
                  <p
                    className="text-xs truncate"
                    style={{ color: '#6B7280' }}
                  >
                    {card.set}
                  </p>
                  <RarityBadge rarity={card.rarity} className="mt-1" />
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <span
                    className="text-sm font-black"
                    style={{ color: '#1A1F3C' }}
                  >
                    ${card.price.toFixed(2)}
                  </span>
                  <PriceTrend trend={card.trend} />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
