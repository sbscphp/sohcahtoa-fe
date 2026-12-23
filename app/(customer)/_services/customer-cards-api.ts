import { apiClient } from "@/app/_lib/api/client";
import { z } from "zod";
import { API_ENDPOINTS } from "./endpoints";

const cardListResponse = z.object({
  success: z.literal(true),
  data: z.array(z.unknown()),
});

// The list envelope is verified. Individual card fields still need a populated response.
export const customerCardsApi = {
  list: async () => {
    const response = await apiClient.get<unknown>(API_ENDPOINTS.cards.list);
    const result = cardListResponse.safeParse(response);
    if (!result.success) throw new Error("Unable to read the prepaid cards response.");
    return result.data;
  },
  getById: (cardId: string) => apiClient.get<unknown>(API_ENDPOINTS.cards.getById(cardId)),
  block: (cardId: string) => apiClient.post<unknown>(API_ENDPOINTS.cards.block(cardId)),
  unblock: (cardId: string) => apiClient.post<unknown>(API_ENDPOINTS.cards.unblock(cardId)),
};
