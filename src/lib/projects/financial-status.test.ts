import { describe, expect, it } from "vitest";
import {
  computeFinancialStatus,
  WATCH_THRESHOLD,
} from "./financial-status";

describe("computeFinancialStatus", () => {
  it("is no-budget when there is no budget", () => {
    expect(computeFinancialStatus(null, 1000)).toEqual({
      status: "no-budget",
      remainingBudget: null,
    });
  });

  it("is on-track when billable value is below the watch threshold", () => {
    expect(computeFinancialStatus(1000, 500)).toEqual({
      status: "on-track",
      remainingBudget: 500,
    });
  });

  it("is watch at or above the watch threshold", () => {
    const budget = 1000;
    expect(
      computeFinancialStatus(budget, budget * WATCH_THRESHOLD).status,
    ).toBe("watch");
    expect(computeFinancialStatus(budget, 850).status).toBe("watch");
  });

  it("is over-budget when billable value exceeds the budget", () => {
    expect(computeFinancialStatus(1000, 1200)).toEqual({
      status: "over-budget",
      remainingBudget: -200,
    });
  });
});
