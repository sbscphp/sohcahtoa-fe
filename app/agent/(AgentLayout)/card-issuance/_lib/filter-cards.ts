import type { CardFilters, IssuedCard } from "./types";

/** Search matches card ref, customer name and customer id; filters are exact for status and currency. */
export function filterCards(cards: IssuedCard[], filters: CardFilters): IssuedCard[] {
  const q = filters.search.trim().toLowerCase();
  const fromMs = filters.from ? startOfDay(filters.from) : null;
  const toMs = filters.to ? endOfDay(filters.to) : null;

  return cards.filter((card) => {
    if (q && ![card.cardNo, card.customerName, card.customerId].some((v) => v.toLowerCase().includes(q))) return false;
    if (filters.status && card.collectionStatus !== filters.status) return false;
    if (filters.currency && card.currency !== filters.currency) return false;
    const issued = Date.parse(card.dateIssued);
    if (fromMs != null && issued < fromMs) return false;
    if (toMs != null && issued > toMs) return false;
    return true;
  });
}

export function cardStats(cards: IssuedCard[]) {
  return {
    issued: cards.length,
    collected: cards.filter((c) => c.collectionStatus === "Collected").length,
    pendingPickUp: cards.filter((c) => c.collectionStatus === "Pending").length,
  };
}

function startOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function endOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999).getTime();
}
