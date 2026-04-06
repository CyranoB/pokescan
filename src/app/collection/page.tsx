'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useCollection, CollectionItem } from '@/hooks/useCollection';
import { AdBanner } from '@/components/pokescan/AdBanner';
import { CardImagePlaceholder } from '@/components/pokescan/CardImagePlaceholder';
import { RarityBadge } from '@/components/pokescan/RarityBadge';
import { PriceTrend } from '@/components/pokescan/PriceTrend';
import { Scan, Trophy, Trash2 } from 'lucide-react';

export default function CollectionPage() {
  const { collection, removeCard, totalValue, totalCards, topCards, hydrated } = useCollection();

  const sortedItems: CollectionItem[] = useMemo(() => {
    return Object.values(collection).sort((a, b) => b.card.price - a.card.price);
  }, [collection]);

  function handleRemove(id: string, name: string) {
    removeCard(id);
    toast.success(`${name} retiré de votre collection.`, {
      icon: '🗑️',
      style: {
        borderRadius: '12px',
        background: '#1A1A1A',
        color: '#fff',
        fontWeight: 600,
      },
    });
  }

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div
          className="rounded-full animate-spin"
          style={{
            width: '36px',
            height: '36px',
            border: '3px solid #E0E0E0',
            borderTopColor: '#3B4CCA',
          }}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#F5F5F5' }}>
      {/* Header */}
      <div
        className="px-4 pt-12 pb-5"
        style={{ backgroundColor: '#E3350D' }}
      >
        <h1
          className="font-black"
          style={{ color: '#FFFFFF', fontSize: '24px', fontWeight: 900, marginBottom: '4px' }}
        >
          Ma Collection
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '13px', fontWeight: 500 }}>
          {totalCards} {totalCards === 1 ? 'carte' : 'cartes'} · ${totalValue.toFixed(2)} USD
        </p>
      </div>

      {totalCards === 0 ? (
        // Empty state
        <div className="flex flex-col items-center justify-center flex-1 px-6 py-16 gap-4">
          <div
            className="rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#EFF1FB', width: '88px', height: '88px' }}
          >
            <span style={{ fontSize: '40px' }}>📭</span>
          </div>
          <h2
            className="font-black text-center"
            style={{ color: '#1A1A1A', fontSize: '20px', fontWeight: 900 }}
          >
            Aucune carte dans votre collection
          </h2>
          <p className="text-center" style={{ color: '#6B6B6B', fontSize: '14px', maxWidth: '260px' }}>
            Ajoutez vos premières cartes en utilisant le scanner ou la recherche.
          </p>
          <Link href="/scanner">
            <button
              className="rounded-full font-black flex items-center gap-2 px-6 transition-transform active:scale-[0.97]"
              style={{
                backgroundColor: '#FFCB05',
                color: '#1A1A1A',
                height: '52px',
                fontSize: '16px',
                fontWeight: 900,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(255,203,5,0.4)',
              }}
            >
              <Scan size={20} strokeWidth={2.5} />
              Scanner une carte
            </button>
          </Link>
        </div>
      ) : (
        <div className="px-4 pt-4">
          {/* Dashboard */}
          <div
            className="rounded-2xl p-4 mb-4"
            style={{
              backgroundColor: '#FFFFFF',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
            }}
          >
            {/* Stats row */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div
                className="rounded-xl p-3 flex flex-col items-center"
                style={{ backgroundColor: '#EFF1FB' }}
              >
                <span
                  className="font-black"
                  style={{ color: '#3B4CCA', fontSize: '28px', fontWeight: 900, lineHeight: 1 }}
                >
                  {totalCards}
                </span>
                <span style={{ color: '#6B6B6B', fontSize: '12px', fontWeight: 600, marginTop: '2px' }}>
                  {totalCards === 1 ? 'carte' : 'cartes'}
                </span>
              </div>
              <div
                className="rounded-xl p-3 flex flex-col items-center"
                style={{ backgroundColor: '#FFF8E1' }}
              >
                <span
                  className="font-black"
                  style={{ color: '#B8860B', fontSize: '22px', fontWeight: 900, lineHeight: 1 }}
                >
                  ${totalValue.toFixed(2)}
                </span>
                <span style={{ color: '#6B6B6B', fontSize: '12px', fontWeight: 600, marginTop: '2px' }}>
                  valeur totale USD
                </span>
              </div>
            </div>

            {/* Top 3 */}
            {topCards.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Trophy size={14} style={{ color: '#FFCB05' }} strokeWidth={2.5} />
                  <span
                    style={{ color: '#1A1A1A', fontSize: '13px', fontWeight: 800 }}
                  >
                    Top cartes
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {topCards.map((item, i) => (
                    <div key={item.card.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-black rounded-full flex items-center justify-center flex-shrink-0"
                          style={{
                            fontSize: '10px',
                            fontWeight: 900,
                            backgroundColor: i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : '#CD7F32',
                            color: '#1A1A1A',
                            width: '20px',
                            height: '20px',
                          }}
                        >
                          {i + 1}
                        </span>
                        <span
                          className="truncate font-semibold"
                          style={{ color: '#1A1A1A', fontSize: '13px', maxWidth: '160px' }}
                        >
                          {item.card.name}
                        </span>
                      </div>
                      <span
                        className="font-bold flex-shrink-0"
                        style={{ color: '#B8860B', fontSize: '13px', fontWeight: 800 }}
                      >
                        ${item.card.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Card list */}
          <div className="flex flex-col gap-2 pb-4">
            {sortedItems.map((item, index) => (
              <React.Fragment key={item.card.id}>
                {/* Insert ad after every 3rd card */}
                {index > 0 && index % 3 === 0 && (
                  <div className="rounded-xl overflow-hidden">
                    <AdBanner />
                  </div>
                )}
                <Link href={`/carte/${item.card.id}`}>
                  <div
                    className="rounded-xl flex items-center gap-3 p-3 transition-transform active:scale-[0.98]"
                    style={{
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                    }}
                  >
                    <CardImagePlaceholder
                      name={item.card.name}
                      rarity={item.card.rarity}
                      className="flex-shrink-0"
                      style={{ width: '48px', height: '64px' }}
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className="font-bold truncate"
                        style={{ color: '#1A1A1A', fontSize: '14px', fontWeight: 800 }}
                      >
                        {item.card.name}
                      </p>
                      <p
                        className="text-xs truncate"
                        style={{ color: '#6B6B6B', marginTop: '1px' }}
                      >
                        {item.card.set}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <RarityBadge rarity={item.card.rarity} />
                        <span
                          className="rounded-full px-2 py-0.5 text-xs font-bold"
                          style={{
                            backgroundColor: '#EFF1FB',
                            color: '#3B4CCA',
                            fontSize: '11px',
                            fontWeight: 700,
                          }}
                        >
                          ×{item.quantity}
                        </span>
                        <PriceTrend trend={item.card.trend} />
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                      <span
                        className="font-black"
                        style={{ color: '#1A1A1A', fontSize: '15px', fontWeight: 900 }}
                      >
                        ${item.card.price.toFixed(2)}
                      </span>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleRemove(item.card.id, item.card.name);
                        }}
                        className="flex items-center gap-1 rounded-lg px-2 py-1 transition-opacity active:opacity-70"
                        style={{
                          backgroundColor: '#FDE9E9',
                          color: '#E3350D',
                          fontSize: '12px',
                          fontWeight: 700,
                          border: 'none',
                          cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={12} strokeWidth={2.5} />
                        Retirer
                      </button>
                    </div>
                  </div>
                </Link>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
