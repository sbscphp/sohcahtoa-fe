"use client";

import type { ApiResponse } from "@/app/_lib/api/client";
import { useFetchData } from "@/app/_lib/api/hooks";
import { adminKeys } from "@/app/_lib/api/query-keys";
import {
  adminApi,
  type FxInventorySummary,
  type FxInventorySummaryCurrency,
  type FxInventorySummaryParams,
} from "@/app/admin/_services/admin-api";

function summaryParams(params: FxInventorySummaryParams): FxInventorySummaryParams {
  const next: FxInventorySummaryParams = {};
  if (params.currency) next.currency = params.currency;
  if (params.dateFrom) next.dateFrom = params.dateFrom;
  if (params.dateTo) next.dateTo = params.dateTo;
  return next;
}

/** Returns the summary entry for `params.currency` (the selected currency). */
export function useFxInventorySummary(params: FxInventorySummaryParams) {
  const queryParams = summaryParams(params);
  const query = useFetchData<ApiResponse<FxInventorySummary>>(
    [...adminKeys.fxInventory.summary(queryParams)],
    () =>
      adminApi.fxInventory.getSummary(queryParams) as unknown as Promise<
        ApiResponse<FxInventorySummary>
      >,
    Boolean(queryParams.currency)
  );

  const currencies = query.data?.data?.currencies ?? [];
  const selected = queryParams.currency?.toUpperCase();
  const summary: FxInventorySummaryCurrency | null =
    currencies.find((entry) => entry.currency?.toUpperCase() === selected) ?? null;

  return {
    summary,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
}
