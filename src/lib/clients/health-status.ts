export type ClientHealthStatus = "healthy" | "watch" | "attention";

/**
 * Deterministic per-client health from overdue invoices and open tasks.
 * Kept pure (no I/O) so the business rules are unit-testable.
 */
export function computeClientHealth(
  overdueInvoices: number,
  openTasks: number,
): ClientHealthStatus {
  if (overdueInvoices > 0) return "attention";
  if (openTasks > 0) return "watch";
  return "healthy";
}
