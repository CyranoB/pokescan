'use client';

import { useState, useEffect, useCallback } from 'react';
import { CardEntry } from '@/data/cards';

const STORAGE_KEY = 'pokescan_collection';

export interface CollectionItem {
  card: CardEntry;
  quantity: number;
}

export type Collection = Record<string, CollectionItem>;

export function useCollection() {
  const [collection, setCollection] = useState<Collection>({});
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setCollection(JSON.parse(stored));
      }
    } catch {
      // localStorage not available (SSR or private browsing)
    }
    setHydrated(true);
  }, []);

  // Persist to localStorage whenever collection changes (but not on initial hydration)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
    } catch {
      // ignore write errors
    }
  }, [collection, hydrated]);

  const addCard = useCallback((card: CardEntry) => {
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
      if (existing.quantity <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return {
        ...prev,
        [id]: { ...existing, quantity: existing.quantity - 1 },
      };
    });
  }, []);

  const totalValue = Object.values(collection).reduce(
    (sum, item) => sum + item.card.price * item.quantity,
    0
  );

  const totalCards = Object.values(collection).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const topCards = Object.values(collection)
    .sort((a, b) => b.card.price * b.quantity - a.card.price * a.quantity)
    .slice(0, 3);

  return {
    collection,
    addCard,
    removeCard,
    totalValue,
    totalCards,
    topCards,
    hydrated,
  };
}
