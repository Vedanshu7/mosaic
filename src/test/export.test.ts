import { describe, it, expect, vi } from "vitest";
import { exportCSV } from "@/lib/export";

describe("exportCSV", () => {
  it("does nothing when data is empty", () => {
    const createEl = vi.spyOn(document, "createElement");
    exportCSV([], "test");
    expect(createEl).not.toHaveBeenCalled();
    createEl.mockRestore();
  });

  it("creates correct CSV headers", () => {
    let capturedCSV = "";
    const origBlob = global.Blob;
    global.Blob = class {
      constructor(parts: BlobPart[]) {
        capturedCSV = parts[0] as string;
      }
      slice() { return new origBlob(); }
    } as unknown as typeof Blob;

    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:test");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    const clickSpy = vi.fn();
    vi.spyOn(document, "createElement").mockReturnValue({ href: "", download: "", click: clickSpy } as unknown as HTMLElement);

    exportCSV([{ name: "Alice", age: 30 }], "test");
    expect(capturedCSV).toContain("name,age");
    expect(capturedCSV).toContain("Alice,30");
    global.Blob = origBlob;
  });
});
