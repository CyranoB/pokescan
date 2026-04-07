'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Minus, BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';
import { CARDS } from '@/data/cards';
import { useCollection } from '@/hooks/useCollection';
import { CardImage } from '@/components/pokescan/CardImage';
import { RarityBadge } from '@/components/pokescan/RarityBadge';
import { PriceTrend } from '@/components/pokescan/PriceTrend';

interface Props {
  params: Promise<{ id: string }>;
}

export default function CardDetailPage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const { collection, addCard, removeCard } = useCollection();

  const card = CARDS.find((c) => c.id === id);

  if (!card) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ backgroundColor: '#F5F5F7' }}>
        <div className="text-4xl mb-3">😢</div>
        <p className="text-lg font-bold" style={{ color: '#1A1F3C' }}>Carte introuvable</p>
        <button
          onClick={() => router.back()}
          className="mt-4 px-6 py-3 rounded-full font-bold text-sm"
          style={{ backgroundColor: '#E3350D', color: '#FFFFFF' }}
        >
          Retour
        </button>
      </div>
    );
  }

  const entry = collection[card.id];
  const quantity = entry?.quantity ?? 0;
  const isInCollection = quantity > 0;

  const handleAdd = () => {
    addCard(card);
    toast.success('Carte ajoutée à votre collection !', {
      icon: '✨',
      style: {
        backgroundColor: '#1A1F3C',
        color: '#FFCB05',
        fontWeight: 700,
      },
    });
  };

  const handleRemove = () => {
    removeCard(card.id);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F5F7' }}>
      {/* Top bar */}
      <div
        className="flex items-center gap-3 px-4 pt-5 pb-4"
        style={{ backgroundColor: '#1A1F3C' }}
      >
        <button
          onClick={() => router.back()}
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
          aria-label="Retour"
        >
          <ArrowLeft size={18} color="#FFFFFF" />
        </button>
        <h1
          className="text-base font-black flex-1 truncate"
          style={{ color: '#FFFFFF' }}
        >
          Détail de la carte
        </h1>
        {isInCollection && (
          <div
            className="flex items-center gap-1 px-3 py-1.5 rounded-full"
            style={{ backgroundColor: 'rgba(255,203,5,0.2)' }}
          >
            <BookOpen size={12} color="#FFCB05" />
            <span
              className="text-xs font-bold"
              style={{ color: '#FFCB05' }}
            >
              ×{quantity}
            </span>
          </div>
        )}
      </div>

      {/* Card Art - centered, large */}
      <div
        className="flex justify-center pt-8 pb-6 px-4"
        style={{
          background: 'linear-gradient(180deg, #1A1F3C 0%, #F5F5F7 100%)',
        }}
      >
        <CardImage card={card} size="lg" />
      </div>

      {/* Card Info */}
      <div className="px-4">
        <div
          className="rounded-[16px] p-4"
          style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
        >
          {/* Name & set */}
          <h2
            className="text-2xl font-black leading-tight"
            style={{ color: '#1A1F3C' }}
          >
            {card.name}
          </h2>
          <p
            className="text-sm font-semibold mt-0.5 mb-3"
            style={{ color: '#6B7280' }}
          >
            {card.set}
          </p>

          <RarityBadge rarity={card.rarity} />

          {/* Price */}
          <div
            className="mt-4 p-4 rounded-[12px] flex items-center justify-between"
            style={{ backgroundColor: '#F5F5F7' }}
          >
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wide mb-0.5"
                style={{ color: '#6B7280' }}
              >
                Prix marché
              </p>
              <div className="flex items-center gap-2">
                <span
                  className="text-3xl font-black"
                  style={{ color: '#1A1F3C' }}
                >
                  ${card.price.toFixed(2)}
                </span>
                <span
                  className="text-sm font-semibold"
                  style={{ color: '#6B7280' }}
                >
                  USD
                </span>
              </div>
            </div>
            <PriceTrend trend={card.trend} />
          </div>
        </div>

        {/* Collection actions */}
        <div className="mt-4 space-y-3">
          {!isInCollection ? (
            <button
              onClick={handleAdd}
              className="w-full py-4 rounded-full font-black text-base flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98]"
              style={{
                backgroundColor: '#E3350D',
                color: '#FFFFFF',
                boxShadow: '0 4px 16px rgba(227,53,13,0.35)',
              }}
            >
              <Plus size={20} strokeWidth={2.5} />
              Ajouter à ma collection
            </button>
          ) : (
            <>
              <div
                className="rounded-[16px] p-4 flex items-center justify-between"
                style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
              >
                <div className="flex items-center gap-2">
                  <BookOpen size={16} style={{ color: '#3B4CCA' }} />
                  <span
                    className="text-sm font-bold"
                    style={{ color: '#1A1F3C' }}
                  >
                    Déjà dans la collection
                  </span>
                </div>
                <span
                  className="text-sm font-black px-3 py-1 rounded-full"
                  style={{ backgroundColor: '#F5F5F7', color: '#1A1F3C' }}
                >
                  ×{quantity}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAdd}
                  className="flex-1 py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98]"
                  style={{
                    backgroundColor: '#E3350D',
                    color: '#FFFFFF',
                  }}
                >
                  <Plus size={16} strokeWidth={2.5} />
                  Ajouter encore
                </button>
                <button
                  onClick={handleRemove}
                  className="flex-1 py-3.5 rounded-[8px] font-bold text-sm flex items-center justify-center gap-2 border-2 transition-all duration-200 active:scale-[0.98]"
                  style={{
                    borderColor: '#E3350D',
                    color: '#E3350D',
                    backgroundColor: 'transparent',
                  }}
                >
                  <Minus size={16} strokeWidth={2.5} />
                  Retirer
                </button>
              </div>
            </>
          )}
        </div>

        {/* Bottom spacer */}
        <div className="h-6" />
      </div>
    </div>
  );
}
