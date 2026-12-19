import { formatCurrencyAmount } from "@/app/(customer)/_lib/currency";
import { formatLocalDate, formatShortTime } from "@/app/utils/helper/formatLocalDate";

/** "$400", "€500", "₦1,600,000.00": naira keeps its kobo, foreign currencies drop empty cents. */
export function formatIssuedAmount(value: number, currency: string): string {
  const digits = currency === "NGN" ? 2 : 0;
  return formatCurrencyAmount(value, currency, { minimumFractionDigits: digits, maximumFractionDigits: 2 });
}

export function formatIssuedDate(iso: string | null | undefined): string {
  return iso ? formatLocalDate(iso, "MMM d yyyy") : "-";
}

export function formatIssuedTime(iso: string | null | undefined): string {
  return iso ? formatShortTime(iso) : "";
}

/** "Nov 17 2025 | 11:00am" as shown in the detail header. */
export function formatIssuedDateTime(iso: string): string {
  return `${formatIssuedDate(iso)} | ${formatIssuedTime(iso).replace(" ", "")}`;
}
