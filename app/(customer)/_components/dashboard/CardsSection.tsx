"use client";

import { Skeleton } from "@mantine/core";
import { WalletCards } from "lucide-react";
import { useFetchData } from "@/app/_lib/api/hooks";
import { customerCardsApi } from "../../_services/customer-cards-api";

export default function CardsSection() {
  const cards = useFetchData(["customer", "cards", "list"], customerCardsApi.list);
  const count = cards.data?.data.length;

  return (
    <div className="flex flex-col gap-[15px] rounded-2xl bg-[#FAFAFA] p-2 shadow-sm">
      <h2 className="text-sm font-normal leading-[120%] text-[#232323]">Cards</h2>
      {cards.isLoading ? (
        <Skeleton height={156} radius={20} />
      ) : (
        <div className="flex min-h-[156px] flex-col items-center justify-center gap-2 rounded-[20px] border border-dashed border-gray-300 p-4 text-center">
          <WalletCards className="size-8 text-gray-500" aria-hidden />
          {cards.isError ? (
            <>
              <p className="text-sm text-gray-600">Unable to load your prepaid cards.</p>
              <button
                type="button"
                className="text-sm font-medium text-[#DD4F05]"
                onClick={() => void cards.refetch()}
                disabled={cards.isFetching}
              >
                Try again
              </button>
            </>
          ) : (
            <p className="text-sm text-gray-600">
              {count === 0
                ? "You have no prepaid cards yet."
                : `${count} prepaid card${count === 1 ? "" : "s"} available. Card details are currently unavailable.`}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
