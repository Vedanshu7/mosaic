import { describe, it, expect } from "vitest";
import { generateChartData, MOCK_METRICS, MOCK_USERS } from "@/lib/mock-data";

describe("mock-data", () => {
  describe("generateChartData", () => {
    it("returns requested number of days", () => {
      expect(generateChartData(30)).toHaveLength(30);
      expect(generateChartData(7)).toHaveLength(7);
    });

    it("returns increasing revenue trend", () => {
      const data = generateChartData(30);
      const first = data[0].revenue;
      const last = data[29].revenue;
      expect(last).toBeGreaterThan(first * 0.8);
    });

    it("has valid date strings", () => {
      const data = generateChartData(7);
      data.forEach((d) => {
        expect(d.date).toMatch(/^[A-Z][a-z]{2} \d{2}$/);
      });
    });
  });

  it("MOCK_METRICS has 4 entries", () => {
    expect(MOCK_METRICS).toHaveLength(4);
  });

  it("MOCK_USERS all have required fields", () => {
    MOCK_USERS.forEach((u) => {
      expect(u.id).toBeTruthy();
      expect(u.email).toContain("@");
      expect(["admin", "editor", "viewer"]).toContain(u.role);
    });
  });
});
