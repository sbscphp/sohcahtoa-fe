"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Group, Select, Text, TextInput } from "@mantine/core";
import { ListFilter, Search } from "lucide-react";
import DynamicTableSection from "@/app/admin/_components/DynamicTableSection";
import RowActionIcon from "@/app/admin/_components/RowActionIcon";
import { StatusBadge } from "@/app/admin/_components/StatusBadge";
import { adminRoutes } from "@/lib/adminRoutes";
import type { AgentFxDisbursementRow } from "../_data/agentFxInventoryMock";
import { TOTAL_FX_DISBURSEMENTS } from "../_data/totalFxInventoryMock";
import {
  CurrencyLabel,
  ExportButton,
  TimestampCell,
  downloadCsv,
  paginate,
} from "./agentFxInventory/detailShared";
import AvailableFxInventoryCard from "./totalFxInventory/AvailableFxInventoryCard";

const DISBURSEMENT_HEADERS = [
  { label: "Reference", key: "reference" },
  { label: "Currency", key: "currency" },
  { label: "Amount Disbursed", key: "amount" },
  { label: "Date Disbursed", key: "date" },
  { label: "Workflow Stage", key: "stage" },
  { label: "Status", key: "status" },
  { label: "Action", key: "action" },
];

const STATUS_FILTER_OPTIONS = ["Pending", "Approved", "Rejected"];

export default function TotalFxInventorySection() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  // TODO: replace client-side filtering of mock rows with the disbursements API hook.
  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return TOTAL_FX_DISBURSEMENTS.filter((row) => {
      if (statusFilter && row.status !== statusFilter) return false;
      if (!keyword) return true;
      return [row.reference, row.currency, row.amount, row.workflowStage].some((value) =>
        value.toLowerCase().includes(keyword)
      );
    });
  }, [search, statusFilter]);

  const { rows, totalPages, currentPage } = paginate(filtered, page);

  const renderRow = (item: AgentFxDisbursementRow) => [
    <Text key="reference" size="sm" fw={500}>
      {item.reference}
    </Text>,
    <CurrencyLabel key="currency" code={item.currency} label={item.currency} />,
    <Text key="amount" size="sm">
      {item.amount}
    </Text>,
    <TimestampCell key="date" date={item.date} time={item.time} />,
    <Text key="stage" size="sm">
      {item.workflowStage}
    </Text>,
    <StatusBadge key="status" status={item.status} />,
    <RowActionIcon
      key="action"
      // TODO: mock IDs won't resolve until the API is integrated.
      onClick={() => router.push(adminRoutes.adminSettlementDisbursementDetails(item.id))}
    />,
  ];

  const handleExport = () => {
    const dateStamp = new Date().toISOString().slice(0, 10);
    downloadCsv(
      `total-fx-disbursements-${dateStamp}.csv`,
      ["Reference", "Currency", "Amount Disbursed", "Date", "Time", "Workflow Stage", "Status"],
      filtered.map((row) => [
        row.reference,
        row.currency,
        row.amount,
        row.date,
        row.time,
        row.workflowStage,
        row.status,
      ])
    );
  };

  return (
    <div className="space-y-4">
      <AvailableFxInventoryCard />

      <section className="rounded-lg bg-white p-5">
        <Group justify="space-between" wrap="wrap" mb="md">
          <div className="flex items-center gap-4">
            <h2 className="text-base font-semibold">Disbursement</h2>
            <TextInput
              placeholder="Enter keyword"
              leftSection={<Search size={16} color="#DD4F05" />}
              value={search}
              onChange={(event) => {
                setSearch(event.currentTarget.value);
                setPage(1);
              }}
              w={320}
              radius="xl"
            />
          </div>
          <Group>
            <Select
              value={statusFilter}
              onChange={(value) => {
                setStatusFilter(value);
                setPage(1);
              }}
              data={STATUS_FILTER_OPTIONS}
              placeholder="Filter By"
              clearable
              radius="xl"
              w={150}
              rightSection={statusFilter ? undefined : <ListFilter size={16} />}
              aria-label="Filter by status"
            />
            <ExportButton onClick={handleExport} />
          </Group>
        </Group>
        <DynamicTableSection
          headers={DISBURSEMENT_HEADERS}
          data={rows}
          loading={false}
          renderItems={renderRow}
          emptyTitle="No Disbursements Found"
          emptyMessage="There are currently no disbursements to display."
          pagination={
            filtered.length > 0
              ? {
                  page: currentPage,
                  totalPages,
                  onNext: () => setPage(Math.min(currentPage + 1, totalPages)),
                  onPrevious: () => setPage(Math.max(currentPage - 1, 1)),
                  onPageChange: setPage,
                }
              : undefined
          }
        />
      </section>
    </div>
  );
}
