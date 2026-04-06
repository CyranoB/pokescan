'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { MOCK_CARDS } from '@/data/cards';
import { useCollection } from '@/hooks/useCollection';
import { CardImagePlaceholder } from '@/components/pokescan/CardImagePlaceholder';
import { RarityBadge } from '@/components/pokescan/RarityBadge';
import { PriceTrend } from '@/components/pokescan/PriceTrend';
import { ArrowLeft, Plus, Trash2, CheckCircle2 } from 'lucide-react';

export default function CardDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { collection, addCard, removeCard } = useCollection();

  const card = MOCK_CARDS.find((c) => c.id === params.id);

  if (!card) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 gap-4">
        <span style={{ fontSize: '48px' }}>🔍</span>
        <h2
          className="font-black text-center"
          style={{ color: '#1A1A1A', fontSize: '20px', fontWeight: 900 }}
        >
          Carte introuvable
        </h2>
        <p className="text-center" style={{ color: '#6B6B6B', fontSize: '14px' }}>
          Cette carte n&apos;existe pas dans notre base de données.
        </p>
        <button
          onClick={() => router.push('/recherche')}
          className="rounded-full px-6 font-bold"
          style={{
            backgroundColor: '#3B4CCA',
            color: '#FFFFFF',
            height: '48px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '15px',
            fontWeight: 700,
          }}
        >
          Retour à la recherche
        </button>
      </div>
    );
  }

  const collectionItem = collection[card.id];
  const isInCollection = !!collectionItem;
  const quantity = collectionItem?.quantity ?? 0;

  function handleAdd() {
    addCard(card!);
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

  function handleRemove() {
    removeCard(card!.id);
    toast.success('Carte retirée de votre collection.', {
      icon: '🗑️',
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
      {/* Back bar */}
      <div
        className="px-4 pt-12 pb-3 flex items-center gap-3"
        style={{ backgroundColor: '#E3350D' }}
      >
        <button
          onClick={() => router.back()}
          className="flex items-center justify-center rounded-full transition-opacity active:opacity-70"
          style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            width: '36px',
            height: '36px',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={18} color="white" strokeWidth={2.5} />
        </button>
        <span
          className="font-bold truncate"
          style={{ color: '#FFFFFF', fontSize: '16px', fontWeight: 700 }}
        >
          Détail de la carte
        </span>
      </div>

      <div className="px-4 pt-4 pb-6">
        {/* Card image */}
        <CardImagePlaceholder
          name={card.name}
          rarity={card.rarity}
          className="w-full mb-4"
          style={{ height: '260px' }}
        />

        {/* Card info */}
        <div
          className="rounded-2xl p-5"
          style={{
            backgroundColor: '#FFFFFF',
            boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
          }}
        >
          <h1
            className="font-black mb-1"
            style={{ color: '#1A1A1A', fontSize: '26px', fontWeight: 900, lineHeight: 1.1 }}
          >
            {card.name}
          </h1>
          <p style={{ color: '#6B6B6B', fontSize: '14px', marginBottom: '12px' }}>
            {card.set}
          </p>

          <div className="flex items-center gap-3 mb-4">
            <RarityBadge rarity={card.rarity} />
            <PriceTrend trend={card.trend} />
          </div>

          {/* Price block */}
          <div
            className="rounded-xl p-4 mb-5 flex items-center justify-between"
            style={{ backgroundColor: '#FFF8E1' }}
          >
            <span style={{ color: '#6B6B6B', fontSize: '13px', fontWeight: 600 }}>
              Valeur marchande
            </span>
            <span
              className="font-black"
              style={{ color: '#B8860B', fontSize: '26px', fontWeight: 900 }}
            >
              ${card.price.toFixed(2)} USD
            </span>
          </div>

          {/* Collection status */}
          {isInCollection && (
            <div
              className="rounded-xl p-3 mb-3 flex items-center gap-2"
              style={{ backgroundColor: '#F1FBF1' }}
            >
              <CheckCircle2 size={18} style={{ color: '#388E3C' }} strokeWidth={2.5} />
              <span style={{ color: '#388E3C', fontSize: '14px', fontWeight: 700 }}>
                Dans votre collection — {quantity}×
              </span>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col gap-2">
            <button
              onClick={handleAdd}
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

            {isInCollection && (
              <button
                onClick={handleRemove}
                className="w-full rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
                style={{
                  backgroundColor: '#FDE9E9',
                  color: '#E3350D',
                  height: '48px',
                  fontSize: '15px',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <Trash2 size={18} strokeWidth={2.5} />
                Retirer de la collection
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
