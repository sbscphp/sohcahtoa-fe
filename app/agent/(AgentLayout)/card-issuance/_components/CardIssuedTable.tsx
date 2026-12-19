"use client";

import { useMemo } from "react";
import { Text } from "@mantine/core";
import { useRouter } from "next/navigation";
import SearchInput from "@/app/admin/_components/SearchInput";
import { ActionButton } from "@/app/admin/_components/ActionButton";
import { TableWrapper, type PaginatedTableColumn } from "@/app/agent/_components/common";
import type { TableFilterValues } from "@/app/(customer)/_components/common/table/TableFilterSheet";
import { CARD_FILTER_OPTIONS } from "../constant";
import { formatIssuedAmount, formatIssuedDate, formatIssuedTime } from "../_lib/format";
import type { IssuedCard } from "../_lib/types";
import { CardStatusBadge } from "./CardStatusBadge";

interface Props {
  cards: IssuedCard[];
  loading?: boolean;
  page: number;
  /** Total rows after search and filters (the table only receives the current page). */
  total: number;
  search: string;
  filterValues: TableFilterValues;
  onSearchChange: (value: string) => void;
  onFiltersApply: (values: TableFilterValues) => void;
  onPageChange: (page: number) => void;
  onExportClick: () => void;
}

const PAGE_SIZE = 10;

export function CardIssuedTable({
  cards,
  loading = false,
  page,
  total,
  search,
  filterValues,
  onSearchChange,
  onFiltersApply,
  onPageChange,
  onExportClick,
}: Readonly<Props>) {
  const router = useRouter();
  const open = (card: IssuedCard) => router.push(`/agent/card-issuance/${card.id}`);

  const columns = useMemo<PaginatedTableColumn<IssuedCard>[]>(
    () => [
      {
        key: "cardNo",
        label: "Card No",
        render: (c) => <p className="text-sm leading-5 text-body-text-300">{c.cardNo}</p>,
      },
      {
        key: "customer",
        label: "Customer",
        render: (c) => (
          <div>
            <Text fw={500} size="sm">
              {c.customerName}
            </Text>
            <Text size="xs" c="dimmed">
              ID:{c.customerId}
            </Text>
          </div>
        ),
      },
      {
        key: "amount",
        label: "Amount Issued",
        render: (c) => <p className="text-sm font-medium leading-5 text-body-text-300">{formatIssuedAmount(c.amount, c.currency)}</p>,
      },
      {
        key: "dateIssued",
        label: "Date Issued",
        render: (c) => (
          <div>
            <p className="text-sm leading-5 text-body-text-300">{formatIssuedDate(c.dateIssued)}</p>
            <p className="text-xs leading-5 text-body-text-200">{formatIssuedTime(c.dateIssued)}</p>
          </div>
        ),
      },
      {
        key: "status",
        label: "Collection Status",
        render: (c) => <CardStatusBadge status={c.collectionStatus} />,
      },
      {
        key: "action",
        label: "",
        headerClassName: "w-12",
        className: "w-12",
        render: (c) => (
          <ActionButton
            onClick={() => open(c)}
            aria-label={`View issued card for ${c.customerName}`}
          />
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router],
  );

  return (
    <div className="my-5 rounded-lg bg-white p-5">
      <TableWrapper
        title="Card Issued"
        filters={CARD_FILTER_OPTIONS}
        filterValues={filterValues}
        onFiltersApply={onFiltersApply}
        filterSheetTitle="Filter Cards"
        onExportClick={onExportClick}
        toolbarBelowFilters={
          <SearchInput
            placeholder="Search by customer, ID or card no"
            w="100%"
            maw={380}
            value={search}
            onChange={(e) => onSearchChange(e.currentTarget.value)}
          />
        }
        data={cards}
        columns={columns}
        page={page}
        onPageChange={onPageChange}
        totalPages={Math.max(1, Math.ceil(total / PAGE_SIZE))}
        pageSize={PAGE_SIZE}
        keyExtractor={(c) => c.id}
        emptyTitle="No Cards Found"
        emptyMessage="No issued cards match your search or filters."
        isLoading={loading}
        onRowClick={open}
      />
    </div>
  );
}
