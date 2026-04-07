'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { CARDS } from '@/data/cards';
import { CardImage } from '@/components/pokescan/CardImage';
import { RarityBadge } from '@/components/pokescan/RarityBadge';
import { PriceTrend } from '@/components/pokescan/PriceTrend';

export default function RecherchePage() {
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
        <h1
          className="text-xl font-black mb-4"
          style={{ color: '#FFFFFF' }}
        >
          Rechercher des cartes
        </h1>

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
            placeholder="Nom de la carte..."
            className="w-full pl-9 pr-10 py-3 rounded-[12px] text-sm font-semibold outline-none"
            style={{
              backgroundColor: '#FFFFFF',
              color: '#1A1F3C',
              border: 'none',
            }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
              aria-label="Effacer la recherche"
            >
              <X size={14} style={{ color: '#6B7280' }} />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="px-4 pt-3 pb-4">
        <p
          className="text-xs font-semibold mb-3"
          style={{ color: '#6B7280' }}
        >
          {query.trim()
            ? `${filtered.length} résultat${filtered.length > 1 ? 's' : ''} pour « ${query} »`
            : `${filtered.length} cartes disponibles`}
        </p>

        {filtered.length === 0 ? (
          <div
            className="rounded-[16px] p-8 text-center"
            style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
          >
            <div className="text-4xl mb-3">🔍</div>
            <p
              className="text-base font-bold mb-1"
              style={{ color: '#1A1F3C' }}
            >
              Aucun résultat pour « {query} »
            </p>
            <p
              className="text-sm"
              style={{ color: '#6B7280' }}
            >
              Essayez un autre nom de carte
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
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
                    className="text-xs truncate mb-1"
                    style={{ color: '#6B7280' }}
                  >
                    {card.set}
                  </p>
                  <RarityBadge rarity={card.rarity} />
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
