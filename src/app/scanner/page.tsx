'use client';

import React, { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import { Input } from '@/components/ui/input';
import { MOCK_CARDS, CardEntry } from '@/data/cards';
import { useCollection } from '@/hooks/useCollection';
import { CardImagePlaceholder } from '@/components/pokescan/CardImagePlaceholder';
import { RarityBadge } from '@/components/pokescan/RarityBadge';
import { PriceTrend } from '@/components/pokescan/PriceTrend';
import { Search, Scan, ArrowLeft, Plus, CheckCircle2 } from 'lucide-react';

export default function ScannerPage() {
  const [query, setQuery] = useState('');
  const [selectedCard, setSelectedCard] = useState<CardEntry | null>(null);
  const { collection, addCard } = useCollection();

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return MOCK_CARDS.filter((c) => c.name.toLowerCase().includes(q));
  }, [query]);

  const isInCollection = selectedCard ? !!collection[selectedCard.id] : false;

  function handleSelect(card: CardEntry) {
    setSelectedCard(card);
    setQuery('');
  }

  function handleAdd() {
    if (!selectedCard) return;
    addCard(selectedCard);
    toast.success('Carte ajoutée à votre collection !', {
      icon: '✅',
      style: {
        borderRadius: '12px',
        background: '#1A1A1A',
        color: '#fff',
        fontWeight: 600,
      },
    });
  }

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#F5F5F5' }}>
      {/* Header */}
      <div
        className="px-4 pt-12 pb-5 flex items-center gap-3"
        style={{ backgroundColor: '#E3350D' }}
      >
        <div
          className="flex items-center justify-center rounded-full"
          style={{ backgroundColor: 'rgba(255,255,255,0.2)', width: '36px', height: '36px' }}
        >
          <Scan size={18} color="white" strokeWidth={2.5} />
        </div>
        <h1
          className="font-black"
          style={{ color: '#FFFFFF', fontSize: '22px', fontWeight: 900 }}
        >
          Scanner une carte
        </h1>
      </div>

      <div className="flex-1 px-4 pt-4">
        {selectedCard ? (
          // Card detail panel
          <div>
            <button
              onClick={() => setSelectedCard(null)}
              className="flex items-center gap-2 mb-4 transition-opacity active:opacity-70"
              style={{ color: '#3B4CCA', fontWeight: 700, fontSize: '14px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <ArrowLeft size={16} strokeWidth={2.5} />
              Retour à la recherche
            </button>
            <CardDetailPanel
              card={selectedCard}
              isInCollection={isInCollection}
              inCollectionQty={collection[selectedCard.id]?.quantity ?? 0}
              onAdd={handleAdd}
            />
          </div>
        ) : (
          // Search UI
          <div>
            <div className="relative mb-4">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                size={18}
                style={{ color: '#9E9E9E' }}
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une carte…"
                className="pl-10 h-12 rounded-xl text-base border-2"
                style={{
                  borderColor: query ? '#3B4CCA' : '#E0E0E0',
                  fontSize: '16px',
                  fontWeight: 500,
                  backgroundColor: '#FFFFFF',
                  fontFamily: 'Nunito, sans-serif',
                }}
                autoFocus
              />
            </div>

            {query.trim() === '' ? (
              <div className="flex flex-col items-center py-12 gap-3">
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#EFF1FB', width: '72px', height: '72px' }}
                >
                  <Scan size={32} style={{ color: '#3B4CCA' }} strokeWidth={2} />
                </div>
                <p
                  className="font-semibold text-center"
                  style={{ color: '#6B6B6B', fontSize: '15px' }}
                >
                  Saisissez le nom d&apos;une carte pour l&apos;identifier
                </p>
                <p style={{ color: '#9E9E9E', fontSize: '13px' }}>
                  Ex: Charizard, Pikachu, Mewtwo…
                </p>
              </div>
            ) : results.length === 0 ? (
              <div className="flex flex-col items-center py-12 gap-3">
                <p className="font-semibold" style={{ color: '#6B6B6B', fontSize: '15px' }}>
                  Aucune carte trouvée pour &ldquo;{query}&rdquo;
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {results.map((card) => (
                  <button
                    key={card.id}
                    onClick={() => handleSelect(card)}
                    className="w-full text-left rounded-xl p-3 flex items-center gap-3 transition-transform active:scale-[0.98]"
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
                      <div className="flex items-center gap-2 mt-1">
                        <RarityBadge rarity={card.rarity} />
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p
                        className="font-black"
                        style={{ color: '#1A1A1A', fontSize: '15px', fontWeight: 900 }}
                      >
                        ${card.price.toFixed(2)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function CardDetailPanel({
  card,
  isInCollection,
  inCollectionQty,
  onAdd,
}: {
  card: CardEntry;
  isInCollection: boolean;
  inCollectionQty: number;
  onAdd: () => void;
}) {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        backgroundColor: '#FFFFFF',
        boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
      }}
    >
      {/* Card image */}
      <CardImagePlaceholder
        name={card.name}
        rarity={card.rarity}
        className="w-full"
        style={{ height: '220px' }}
      />

      <div className="p-5">
        {/* Name & set */}
        <div className="mb-3">
          <h2
            className="font-black"
            style={{ color: '#1A1A1A', fontSize: '22px', fontWeight: 900, lineHeight: 1.1 }}
          >
            {card.name}
          </h2>
          <p style={{ color: '#6B6B6B', fontSize: '14px', marginTop: '4px' }}>
            {card.set}
          </p>
        </div>

        {/* Rarity & trend */}
        <div className="flex items-center gap-3 mb-4">
          <RarityBadge rarity={card.rarity} />
          <PriceTrend trend={card.trend} />
        </div>

        {/* Price */}
        <div
          className="rounded-xl p-4 mb-4 flex items-center justify-between"
          style={{ backgroundColor: '#FFF8E1' }}
        >
          <span style={{ color: '#6B6B6B', fontSize: '13px', fontWeight: 600 }}>
            Valeur marchande
          </span>
          <span
            className="font-black"
            style={{ color: '#B8860B', fontSize: '24px', fontWeight: 900 }}
          >
            ${card.price.toFixed(2)} USD
          </span>
        </div>

        {/* Add button */}
        {isInCollection ? (
          <div className="flex flex-col gap-2">
            <div
              className="w-full rounded-xl flex items-center justify-center gap-2 py-3"
              style={{ backgroundColor: '#F1FBF1', color: '#388E3C', fontSize: '14px', fontWeight: 700 }}
            >
              <CheckCircle2 size={18} strokeWidth={2.5} />
              Dans la collection ({inCollectionQty}×)
            </div>
            <button
              onClick={onAdd}
              className="w-full rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
              style={{
                backgroundColor: '#EFF1FB',
                color: '#3B4CCA',
                height: '48px',
                fontSize: '14px',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <Plus size={18} strokeWidth={2.5} />
              Déjà dans la collection (Ajouter encore)
            </button>
          </div>
        ) : (
          <button
            onClick={onAdd}
            className="w-full rounded-full font-black flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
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
            <Plus size={20} strokeWidth={2.5} />
            Ajouter à ma collection
          </button>
        )}
      </div>
    </div>
  );
}
