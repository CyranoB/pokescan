'use client';

import { useState, useEffect, useCallback } from 'react';
import { PokemonCard } from '@/data/cards';

const STORAGE_KEY = 'pokescan_collection';

export interface CollectionEntry {
  card: PokemonCard;
  quantity: number;
}

type CollectionState = Record<string, CollectionEntry>;

export function useCollection() {
  const [collection, setCollection] = useState<CollectionState>({});
  const [hydrated, setHydrated] = useState(false);

  // Hydration-safe initialization from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CollectionState;
        setCollection(parsed);
      }
    } catch {
      // ignore parse errors
    }
    setHydrated(true);
  }, []);

  // Persist on every state change (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
    } catch {
      // ignore storage errors
    }
  }, [collection, hydrated]);

  const addCard = useCallback((card: PokemonCard) => {
    setCollection((prev) => {
      const existing = prev[card.id];
      return {
        ...prev,
        [card.id]: {
          card,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  }, []);

  const removeCard = useCallback((id: string) => {
    setCollection((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      if (existing.quantity > 1) {
        return {
          ...prev,
          [id]: { ...existing, quantity: existing.quantity - 1 },
        };
      }
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const removeAllOfCard = useCallback((id: string) => {
    setCollection((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  // Sorted by price descending
  const collectionArray: CollectionEntry[] = Object.values(collection).sort(
    (a, b) => b.card.price - a.card.price
  );

  const totalValue = collectionArray.reduce(
    (sum, entry) => sum + entry.card.price * entry.quantity,
    0
  );

  const cardCount = collectionArray.reduce(
    (sum, entry) => sum + entry.quantity,
    0
  );

  return {
    collection,
    collectionArray,
    totalValue,
    cardCount,
    hydrated,
    addCard,
    removeCard,
    removeAllOfCard,
  };
}
