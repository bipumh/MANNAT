import { describe, expect, it } from "vitest";
import {
  budgetToInput,
  formatBudget,
  formatCompact,
  formatCurrency,
  formatCurrencyPrecise,
  formatDateOnly,
  formatDateOnlyShort,
  formatDuration,
  toDateOnlyString,
} from "./format";

describe("formatCurrency", () => {
  it("formats whole-dollar amounts without decimals", () => {
    expect(formatCurrency(2450000)).toBe("$2,450,000");
    expect(formatCurrency(0)).toBe("$0");
  });

  it("formats precise amounts with two decimals", () => {
    expect(formatCurrencyPrecise(1234.5)).toBe("$1,234.50");
  });
});

describe("formatBudget / budgetToInput", () => {
  it("renders an em-dash for missing or non-numeric budgets", () => {
    expect(formatBudget(null)).toBe("—");
    expect(formatBudget("not-a-number")).toBe("—");
    expect(formatBudget("1234.5")).toBe("$1,234.50");
  });

  it("round-trips a numeric budget string for inputs", () => {
    expect(budgetToInput(null)).toBe("");
    expect(budgetToInput("1234.5")).toBe("1234.5");
    expect(budgetToInput("abc")).toBe("abc");
  });
});

describe("formatCompact", () => {
  it("renders compact notation with one decimal", () => {
    expect(formatCompact(2450000)).toBe("2.5M");
    expect(formatCompact(4800)).toBe("4.8K");
  });
});

describe("formatDuration", () => {
  it("formats minutes, hours, and combined durations", () => {
    expect(formatDuration(0)).toBe("0m");
    expect(formatDuration(-5)).toBe("0m");
    expect(formatDuration(45)).toBe("45m");
    expect(formatDuration(60)).toBe("1h");
    expect(formatDuration(90)).toBe("1h 30m");
  });
});

describe("toDateOnlyString", () => {
  it("returns null for null/undefined/invalid values", () => {
    expect(toDateOnlyString(null)).toBeNull();
    expect(toDateOnlyString(undefined)).toBeNull();
    expect(toDateOnlyString(new Date(NaN))).toBeNull();
    expect(toDateOnlyString("not a date")).toBeNull();
  });

  it("reads local calendar components from a Date object", () => {
    expect(toDateOnlyString(new Date(2026, 0, 15))).toBe("2026-01-15");
    expect(toDateOnlyString(new Date(2026, 11, 3))).toBe("2026-12-03");
  });

  it("preserves YYYY-MM-DD strings verbatim (no timezone shift)", () => {
    expect(toDateOnlyString("2026-01-15")).toBe("2026-01-15");
    expect(toDateOnlyString("2026-01-15T00:00:00.000Z")).toBe("2026-01-15");
  });
});

describe("formatDateOnly / formatDateOnlyShort", () => {
  it("formats date strings and Date objects", () => {
    expect(formatDateOnly("2026-01-15")).toBe("Jan 15, 2026");
    expect(formatDateOnly(new Date(2026, 0, 15))).toBe("Jan 15, 2026");
    expect(formatDateOnlyShort("2026-01-15")).toBe("Jan 15");
  });
});
