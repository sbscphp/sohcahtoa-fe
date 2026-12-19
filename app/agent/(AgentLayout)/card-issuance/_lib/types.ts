/**
 * UI models for agent Card Issuance. There is no agent card endpoint yet (the API only exposes the admin
 * card-provider calls), so these shapes follow the design and live behind `useIssuedCards`.
 */

export type CollectionStatus = "Pending" | "Collected" | "Approved";

export interface CardTransaction {
  id: string;
  reference: string;
  type: string;
  amount: number;
  currency: string;
  date: string;
}

export interface IssuedCard {
  id: string;
  /** Reference shown in the list, e.g. GHA67AGHA. */
  cardNo: string;
  /** Masked card id shown on the detail page, e.g. 63826****. */
  cardId: string;
  /** Full card number, only used in the pick-up confirmation message. */
  cardNumber: string;
  customerName: string;
  customerId: string;
  customerPhone: string;
  amount: number;
  currency: string;
  dateIssued: string;
  collectionStatus: CollectionStatus;
  expiryDate: string;
  cvv: string;
  pickUpLocation: string;
  agentName: string;
  pickUpDate: string | null;
  transactions: CardTransaction[];
}

export interface CardFilters {
  search: string;
  status?: string;
  currency?: string;
  from?: Date | null;
  to?: Date | null;
}
