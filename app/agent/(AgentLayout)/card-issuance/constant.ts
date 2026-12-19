import type { TableFilterGroup } from "@/app/(customer)/_components/common/table/TableFilterSheet";

export type CardFilterKey = "status" | "currency";

export const CARD_FILTER_OPTIONS: TableFilterGroup[] = [
  {
    label: "Filter By Collection Status",
    key: "status",
    type: "single",
    placeholder: "All statuses",
    options: [
      { label: "Pending", value: "Pending" },
      { label: "Collected", value: "Collected" },
      { label: "Approved", value: "Approved" },
    ],
  },
  {
    label: "Filter By Currency",
    key: "currency",
    type: "single",
    placeholder: "All currencies",
    options: [
      { label: "USD", value: "USD" },
      { label: "EUR", value: "EUR" },
      { label: "GBP", value: "GBP" },
      { label: "NGN", value: "NGN" },
    ],
  },
];
