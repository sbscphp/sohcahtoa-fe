import type { AgentFxDisbursementRow } from "./agentFxInventoryMock";

// Mock data for the "Total FX Inventory" outlet tab. Replace with API hooks once available.

export interface FxInventoryLocationSegment {
  name: string;
  value: number;
  color: string;
}

export const TOTAL_FX_INVENTORY_BREAKDOWN: FxInventoryLocationSegment[] = [
  { name: "Lagos", value: 6_850_000, color: "#2B0F02" },
  { name: "Abuja", value: 2_420_786, color: "#5C2103" },
  { name: "Rivers", value: 1_180_000, color: "#8A3203" },
  { name: "Kano", value: 720_000, color: "#B84204" },
  { name: "Oyo", value: 480_000, color: "#DD4F05" },
  { name: "Enugu", value: 350_000, color: "#E88A58" },
];

export const TOTAL_FX_INVENTORY_AMOUNT = TOTAL_FX_INVENTORY_BREAKDOWN.reduce(
  (sum, segment) => sum + segment.value,
  0
);

const CURRENCY_SAMPLES: Array<Pick<AgentFxDisbursementRow, "currency" | "amount">> = [
  { currency: "USD", amount: "$400" },
  { currency: "EUR", amount: "€500" },
  { currency: "NGN", amount: "₦1,600,000.00" },
  { currency: "GBP", amount: "£550" },
  { currency: "USD", amount: "$450" },
  { currency: "EUR", amount: "€400" },
];

const DATE_SAMPLES = [
  { date: "Nov 16 2025", time: "11:00 am" },
  { date: "Nov 21 2025", time: "4:30 pm" },
  { date: "Nov 17 2025", time: "12:30 pm" },
  { date: "Nov 20 2025", time: "9:00 am" },
  { date: "Nov 22 2025", time: "10:00 am" },
  { date: "Nov 23 2025", time: "2:15 pm" },
];

const STATUS_SAMPLES: Array<Pick<AgentFxDisbursementRow, "workflowStage" | "status">> = [
  { workflowStage: "Review", status: "Pending" },
  { workflowStage: "Approval", status: "Pending" },
  { workflowStage: "Approval", status: "Approved" },
  { workflowStage: "Approval", status: "Approved" },
  { workflowStage: "Approval", status: "Rejected" },
  { workflowStage: "Approval", status: "Pending" },
];

export const TOTAL_FX_DISBURSEMENTS: AgentFxDisbursementRow[] = Array.from(
  { length: 18 },
  (_, index) => ({
    id: `total-fx-disbursement-${index + 1}`,
    reference: `DSB-2026-${String(21 + index).padStart(3, "0")}`,
    ...CURRENCY_SAMPLES[index % CURRENCY_SAMPLES.length],
    ...DATE_SAMPLES[(index + Math.floor(index / 6)) % DATE_SAMPLES.length],
    ...STATUS_SAMPLES[index % STATUS_SAMPLES.length],
  })
);
