"use client";

import { useState } from "react";
import { Group, Stack, Text } from "@mantine/core";
import { DonutChart } from "@mantine/charts";
import CurrencySelector from "@/app/admin/_components/CurrencySelector";
import { DateRangePicker } from "@/app/admin/_components/DateRangePicker";
import type { CURRENCIES } from "@/app/admin/_lib/constants";
import {
  TOTAL_FX_INVENTORY_AMOUNT,
  TOTAL_FX_INVENTORY_BREAKDOWN,
} from "../../_data/totalFxInventoryMock";

type CurrencyCode = (typeof CURRENCIES)[number]["code"];

const CHART_SIZE = 200;

// "narrowSymbol" renders "$" rather than "US$", matching the design.
function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function AvailableFxInventoryCard() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  // TODO: pass currency + date range to the inventory breakdown API hook once available.
  const [, setDateRange] = useState<{ dateFrom?: string; dateTo?: string }>({});

  const segments = TOTAL_FX_INVENTORY_BREAKDOWN;
  const total = TOTAL_FX_INVENTORY_AMOUNT;

  return (
    <section className="rounded-xl bg-white p-5">
      <Group justify="space-between" align="center" wrap="wrap" mb="md">
        <h2 className="text-base font-semibold">Available FX Inventory</h2>
        <Group gap="sm">
          <CurrencySelector value={currency} onChange={setCurrency} />
          <div className="w-55">
            <DateRangePicker
              onDateRangeChange={(startDate, endDate) =>
                setDateRange({ dateFrom: startDate || undefined, dateTo: endDate || undefined })
              }
              maxDate={new Date()}
              valueFormat="YYYY-MM-DD"
              placeholder="Last 7 Days"
            />
          </div>
        </Group>
      </Group>

      <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center">
        <div className="relative shrink-0" style={{ width: CHART_SIZE, height: CHART_SIZE }}>
          <DonutChart
            data={segments}
            size={CHART_SIZE}
            thickness={26}
            paddingAngle={1}
            withLabelsLine={false}
            tooltipDataSource="segment"
            valueFormatter={(value) => formatAmount(value, currency)}
          />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <Text fw={600} size="lg">
              {formatAmount(total, currency)}
            </Text>
            <Text size="xs" c="dimmed">
              Total Amount
            </Text>
          </div>
        </div>

        <Stack gap="sm">
          {segments.map((segment) => (
            <Group key={segment.name} gap="xs" wrap="nowrap">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: segment.color }}
              />
              <Text size="sm" c="dimmed">
                {segment.name} - {formatAmount(segment.value, currency)}
              </Text>
            </Group>
          ))}
        </Stack>
      </div>
    </section>
  );
}
