"use client";

import { useCallback, useMemo } from "react";
import { atom, useAtom } from "jotai";
import { MOCK_ISSUED_CARDS } from "../_lib/mock-data";
import { cardStats } from "../_lib/filter-cards";
import type { IssuedCard } from "../_lib/types";

/**
 * Single source for Card Issuance. Held in a shared atom so the list and detail pages agree after a pick-up
 * is confirmed. Swap this for `useFetchData` / `useCreateData` calls once the agent card endpoints exist:
 * the pages only depend on the shape returned here.
 */
const issuedCardsAtom = atom<IssuedCard[]>(MOCK_ISSUED_CARDS);

export function useIssuedCards() {
  const [cards, setCards] = useAtom(issuedCardsAtom);

  const stats = useMemo(() => cardStats(cards), [cards]);

  const getCard = useCallback((id: string) => cards.find((c) => c.id === id), [cards]);

  const confirmPickUp = useCallback(
    (id: string) =>
      setCards((prev) =>
        prev.map((c) =>
          c.id === id && c.collectionStatus === "Pending"
            ? { ...c, collectionStatus: "Collected", pickUpDate: new Date().toISOString() }
            : c,
        ),
      ),
    [setCards],
  );

  return { cards, stats, getCard, confirmPickUp, isLoading: false };
}
