import { describe, expect, it } from "vitest";
import { computeClientHealth } from "./health-status";

describe("computeClientHealth", () => {
  it("is attention when the client has overdue invoices", () => {
    expect(computeClientHealth(1, 0)).toBe("attention");
    expect(computeClientHealth(2, 5)).toBe("attention");
  });

  it("is watch when there are open tasks but no overdue invoices", () => {
    expect(computeClientHealth(0, 3)).toBe("watch");
  });

  it("is healthy with no overdue invoices and no open tasks", () => {
    expect(computeClientHealth(0, 0)).toBe("healthy");
  });
});
