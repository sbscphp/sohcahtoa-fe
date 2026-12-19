import { describe, expect, it } from "vitest";
import { MOCK_ISSUED_CARDS } from "../mock-data";
import { cardStats, filterCards } from "../filter-cards";

describe("filterCards", () => {
  it("returns everything with no filters", () => {
    expect(filterCards(MOCK_ISSUED_CARDS, { search: "" })).toHaveLength(MOCK_ISSUED_CARDS.length);
  });

  it("searches by customer name, customer id and card ref, ignoring case", () => {
    expect(filterCards(MOCK_ISSUED_CARDS, { search: "tunde" }).map((c) => c.customerName)).toEqual(["Tunde Bashorun"]);
    expect(filterCards(MOCK_ISSUED_CARDS, { search: "9025" })).toHaveLength(1);
    expect(filterCards(MOCK_ISSUED_CARDS, { search: "gha67" })).toHaveLength(MOCK_ISSUED_CARDS.length);
  });

  it("filters by status and currency together", () => {
    const rows = filterCards(MOCK_ISSUED_CARDS, { search: "", status: "Pending", currency: "USD" });
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((c) => c.collectionStatus === "Pending" && c.currency === "USD")).toBe(true);
  });

  it("filters by an inclusive date range", () => {
    const rows = filterCards(MOCK_ISSUED_CARDS, { search: "", from: new Date(2025, 10, 21), to: new Date(2025, 10, 22) });
    expect(rows.map((c) => c.customerName).sort()).toEqual(["Jamal Rivers", "Marcus Lee"]);
  });
});

describe("cardStats", () => {
  it("counts issued, collected and pending pick-up", () => {
    expect(cardStats(MOCK_ISSUED_CARDS)).toEqual({ issued: 8, collected: 4, pendingPickUp: 3 });
  });
});
