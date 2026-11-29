export type ProjectFinancialStatus =
  | "on-track"
  | "watch"
  | "over-budget"
  | "no-budget";

/** Billable value at/above this fraction of budget is flagged "watch". */
export const WATCH_THRESHOLD = 0.8;

/**
 * Deterministic project financial status from budget + billable value.
 * Kept pure (no I/O) so the business rules are unit-testable.
 */
export function computeFinancialStatus(
  budget: number | null,
  billableValue: number,
): { status: ProjectFinancialStatus; remainingBudget: number | null } {
  if (budget === null) {
    return { status: "no-budget", remainingBudget: null };
  }
  const remainingBudget = budget - billableValue;
  if (billableValue > budget) {
    return { status: "over-budget", remainingBudget };
  }
  if (billableValue >= budget * WATCH_THRESHOLD) {
    return { status: "watch", remainingBudget };
  }
  return { status: "on-track", remainingBudget };
}
