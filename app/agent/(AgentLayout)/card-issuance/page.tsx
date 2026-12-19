"use client";

import { useMemo } from "react";
import { useTable } from "@/app/_hooks/use-table";
import { downloadCsv } from "@/app/agent/_utils/download-csv";
import { CardIssuedTable } from "./_components/CardIssuedTable";
import { CardStatCards } from "./_components/CardStatCards";
import type { CardFilterKey } from "./constant";
import { useIssuedCards } from "./hooks/useIssuedCards";
import { filterCards } from "./_lib/filter-cards";
import { formatIssuedAmount, formatIssuedDate, formatIssuedTime } from "./_lib/format";

const PAGE_SIZE = 10;

export default function CardIssuancePage() {
  const { cards, stats, isLoading } = useIssuedCards();
  const table = useTable<CardFilterKey>({ initial: { q: "", selections: {}, dateRange: null, page: 1, limit: PAGE_SIZE } });

  const filtered = useMemo(
    () =>
      filterCards(cards, {
        search: table.searchValue,
        status: table.selections.status?.[0],
        currency: table.selections.currency?.[0],
        from: table.dateRange?.[0] ? new Date(table.dateRange[0]) : null,
        to: table.dateRange?.[1] ? new Date(table.dateRange[1]) : null,
      }),
    [cards, table.searchValue, table.selections, table.dateRange],
  );

  // Client-side paging until the list comes from the server.
  const page = table.page ?? 1;
  const pageRows = useMemo(() => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [filtered, page]);

  const handleExport = () =>
    downloadCsv(
      "card-issuance",
      ["Card No", "Customer", "Customer ID", "Amount Issued", "Date Issued", "Collection Status"],
      filtered.map((c) => [
        c.cardNo,
        c.customerName,
        c.customerId,
        formatIssuedAmount(c.amount, c.currency),
        `${formatIssuedDate(c.dateIssued)} ${formatIssuedTime(c.dateIssued)}`,
        c.collectionStatus,
      ]),
    );

  return (
    <div className="space-y-6">
      <CardStatCards issued={stats.issued} collected={stats.collected} pendingPickUp={stats.pendingPickUp} />
      <CardIssuedTable
        cards={pageRows}
        loading={isLoading}
        page={page}
        total={filtered.length}
        search={table.searchValue}
        filterValues={{ selections: table.selections, dateRange: table.dateRange }}
        onSearchChange={table.setSearch}
        onFiltersApply={table.applyFilters}
        onPageChange={table.setPage}
        onExportClick={handleExport}
      />
    </div>
  );
}
