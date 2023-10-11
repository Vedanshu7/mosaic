import { describe, it, expect } from "vitest";
import { presetToRange, formatRange, rangeDays } from "@/lib/date-utils";
import { differenceInDays } from "date-fns";

describe("date-utils", () => {
  it("presetToRange returns correct number of days", () => {
    const range = presetToRange("30d");
    expect(differenceInDays(range.to, range.from)).toBe(29);
  });

  it("formatRange returns formatted string", () => {
    const range = presetToRange("7d");
    const str = formatRange(range);
    expect(str).toMatch(/–/);
    expect(str).toContain("2023");
  });

  it("rangeDays counts inclusive days", () => {
    const range = presetToRange("14d");
    expect(rangeDays(range)).toBe(14);
  });
});
