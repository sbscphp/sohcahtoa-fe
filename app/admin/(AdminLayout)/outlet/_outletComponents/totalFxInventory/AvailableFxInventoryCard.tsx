"use client";

import { useMemo } from "react";
import { Group, Skeleton, Stack, Text } from "@mantine/core";
import { DonutChart } from "@mantine/charts";
import CurrencySelector from "@/app/admin/_components/CurrencySelector";
import { DateRangePicker } from "@/app/admin/_components/DateRangePicker";
import type { CURRENCIES } from "@/app/admin/_lib/constants";
import { useFxInventorySummary } from "../../hooks/useFxInventorySummary";

export type FxCurrencyCode = (typeof CURRENCIES)[number]["code"];

export type TotalFxFilters = {
  currency: FxCurrencyCode;
  dateFrom?: string;
  dateTo?: string;
};

const CHART_SIZE = 200;
const EMPTY_RING_COLOR = "#EAECF0";
const SEGMENT_COLORS = ["#2B0F02", "#5C2103", "#8A3203", "#B84204", "#DD4F05", "#E88A58", "#F4B48F"];

// "narrowSymbol" renders "$" rather than "US$", matching the design.
function formatAmount(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
  }
}

export default function AvailableFxInventoryCard({
  filters,
  onCurrencyChange,
  onDateRangeChange,
}: {
  filters: TotalFxFilters;
  onCurrencyChange: (currency: FxCurrencyCode) => void;
  onDateRangeChange: (dateFrom?: string, dateTo?: string) => void;
}) {
  const { currency } = filters;
  const { summary, isLoading, isError } = useFxInventorySummary(filters);

  const branches = useMemo(
    () =>
      (summary?.branches ?? []).map((branch, index) => ({
        id: branch.branchId || String(index),
        name: branch.branchName || branch.branchCode || "Unnamed branch",
        value: Number(branch.agentBalance) || 0,
        color: SEGMENT_COLORS[index % SEGMENT_COLORS.length],
      })),
    [summary]
  );

  const total = Number(summary?.agentBalance) || 0;
  const slices = branches.filter((branch) => branch.value > 0);
  const hasSlices = slices.length > 0;

  return (
    <section className="rounded-xl bg-white p-5">
      <Group justify="space-between" align="center" wrap="wrap" mb="md">
        <h2 className="text-base font-semibold">Available FX Inventory</h2>
        <Group gap="sm">
          <CurrencySelector value={currency} onChange={onCurrencyChange} />
          <div className="w-55">
            <DateRangePicker
              onDateRangeChange={(startDate, endDate) =>
                onDateRangeChange(startDate || undefined, endDate || undefined)
              }
              maxDate={new Date()}
              valueFormat="YYYY-MM-DD"
              placeholder="Select date range"
            />
          </div>
        </Group>
      </Group>

      {isLoading ? (
        <div className="flex flex-col items-center gap-8 sm:flex-row">
          <Skeleton circle height={CHART_SIZE} />
          <Stack gap="sm">
            <Skeleton height={14} width={200} />
            <Skeleton height={14} width={180} />
            <Skeleton height={14} width={160} />
          </Stack>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-8 sm:flex-row">
          <div className="relative shrink-0" style={{ width: CHART_SIZE, height: CHART_SIZE }}>
            <DonutChart
              data={
                hasSlices ? slices : [{ name: "No balance", value: 1, color: EMPTY_RING_COLOR }]
              }
              size={CHART_SIZE}
              thickness={26}
              paddingAngle={slices.length > 1 ? 1 : 0}
              withLabelsLine={false}
              withTooltip={hasSlices}
              tooltipDataSource="segment"
              valueFormatter={(value) => formatAmount(value, currency)}
            />
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <Text fw={600} size="md">
                {isError ? "—" : formatAmount(total, currency)}
              </Text>
              <Text size="xs" c="dimmed">
                Total Amount
              </Text>
            </div>
          </div>

          <Stack gap="sm">
            {isError ? (
              <Text size="sm" c="dimmed">
                Could not load inventory summary. Try again.
              </Text>
            ) : branches.length === 0 ? (
              <Text size="sm" c="dimmed">
                No branch balances for {currency}.
              </Text>
            ) : (
              branches.map((branch) => (
                <Group key={branch.id} gap="xs" wrap="nowrap">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: branch.color }}
                  />
                  <Text size="sm" c="dimmed">
                    {branch.name} - {formatAmount(branch.value, currency)}
                  </Text>
                </Group>
              ))
            )}
          </Stack>
        </div>
      )}
    </section>
  );
}
