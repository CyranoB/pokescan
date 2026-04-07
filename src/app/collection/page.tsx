'use client';

import React from 'react';
import Link from 'next/link';
import { ScanLine, Trash2 } from 'lucide-react';
import { useCollection } from '@/hooks/useCollection';
import { CardImage } from '@/components/pokescan/CardImage';
import { RarityBadge } from '@/components/pokescan/RarityBadge';
import { PriceTrend } from '@/components/pokescan/PriceTrend';
import { AdBanner } from '@/components/pokescan/AdBanner';

export default function CollectionPage() {
  const { collectionArray, totalValue, cardCount, removeCard, removeAllOfCard, hydrated } = useCollection();

  const top3 = collectionArray.slice(0, 3);

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F5F5F7' }}>
        <div className="text-center">
          <div className="text-3xl mb-2">⏳</div>
          <p className="text-sm font-semibold" style={{ color: '#6B7280' }}>Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F5F7' }}>
      {/* Header */}
      <div
        className="px-4 pt-6 pb-5"
        style={{ backgroundColor: '#1A1F3C' }}
      >
        <h1
          className="text-xl font-black mb-4"
          style={{ color: '#FFFFFF' }}
        >
          Ma collection
        </h1>

        {/* Dashboard stats */}
        {cardCount > 0 ? (
          <>
            <div className="flex gap-3 mb-4">
              <div
                className="flex-1 rounded-[12px] p-3"
                style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
              >
                <div
                  className="text-2xl font-black"
                  style={{ color: '#FFFFFF' }}
                >
                  {cardCount}
                </div>
                <div
                  className="text-xs font-semibold"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  cartes
                </div>
              </div>
              <div
                className="flex-2 rounded-[12px] p-3"
                style={{ backgroundColor: 'rgba(255,203,5,0.15)', flex: 2 }}
              >
                <div
                  className="text-xl font-black"
                  style={{ color: '#FFCB05' }}
                >
                  ${totalValue.toFixed(2)} USD
                </div>
                <div
                  className="text-xs font-semibold"
                  style={{ color: 'rgba(255,203,5,0.7)' }}
                >
                  Valeur totale
                </div>
              </div>
            </div>

            {/* Top 3 cards */}
            {top3.length > 0 && (
              <div>
                <p
                  className="text-xs font-semibold mb-2"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                >
                  Top cartes
                </p>
                <div className="flex gap-2">
                  {top3.map(({ card, quantity }) => (
                    <Link
                      key={card.id}
                      href={`/carte/${card.id}`}
                      className="flex flex-col items-center gap-1"
                    >
                      <CardImage card={card} size="sm" />
                      <div className="text-center">
                        <div
                          className="text-[9px] font-black"
                          style={{ color: '#FFCB05' }}
                        >
                          ${(card.price * quantity).toFixed(2)}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div
            className="rounded-[12px] p-3 text-center"
            style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
          >
            <p
              className="text-sm font-semibold"
              style={{ color: 'rgba(255,255,255,0.6)' }}
            >
              Aucune carte pour l&apos;instant
            </p>
          </div>
        )}
      </div>

      {/* Ad Banner between dashboard and list */}
      <div className="px-4 py-3">
        <AdBanner />
      </div>

      {/* Collection list */}
      <div className="px-4">
        {collectionArray.length === 0 ? (
          <div
            className="rounded-[16px] p-8 text-center"
            style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
          >
            <div className="text-4xl mb-3">📭</div>
            <p
              className="text-base font-bold mb-1"
              style={{ color: '#1A1F3C' }}
            >
              Aucune carte dans votre collection
            </p>
            <p
              className="text-sm mb-4"
              style={{ color: '#6B7280' }}
            >
              Commencez par scanner une carte !
            </p>
            <Link
              href="/scan"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm"
              style={{ backgroundColor: '#E3350D', color: '#FFFFFF' }}
            >
              <ScanLine size={16} />
              Scanner une carte
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-2 pb-4">
            {collectionArray.map(({ card, quantity }, index) => (
              <React.Fragment key={card.id}>
                <Link
                  href={`/carte/${card.id}`}
                  className="flex items-center gap-3 p-3 rounded-[12px] transition-all duration-200 active:scale-[0.98]"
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
                    <div className="flex items-center gap-1">
                      <span
                        className="text-sm font-black"
                        style={{ color: '#1A1F3C' }}
                      >
                        ${card.price.toFixed(2)}
                      </span>
                      <PriceTrend trend={card.trend} />
                    </div>
                    {quantity > 1 && (
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: '#F5F5F7', color: '#6B7280' }}
                      >
                        ×{quantity}
                      </span>
                    )}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        removeAllOfCard(card.id);
                      }}
                      className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition-all duration-200 active:scale-95"
                      style={{ color: '#E3350D', backgroundColor: 'rgba(227,53,13,0.08)' }}
                    >
                      <Trash2 size={10} />
                      Retirer
                    </button>
                  </div>
                </Link>

                {/* Ad after every 3rd card */}
                {(index + 1) % 3 === 0 && index + 1 < collectionArray.length && (
                  <AdBanner key={`ad-${index}`} className="my-1" />
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
