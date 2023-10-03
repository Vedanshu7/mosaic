import { describe, it, expect } from "vitest";
import { renderWithProviders } from "./utils";
import { screen } from "@testing-library/react";
import MetricCard from "@/components/MetricCard";
import type { Metric } from "@/types";

const METRIC: Metric = {
  id: "revenue",
  label: "Total Revenue",
  value: 142580,
  change: 12.5,
  changeType: "increase",
  unit: "$",
};

describe("MetricCard", () => {
  it("renders label and formatted value", () => {
    renderWithProviders(<MetricCard metric={METRIC} />);
    expect(screen.getByText("Total Revenue")).toBeInTheDocument();
    expect(screen.getByText("$142,580")).toBeInTheDocument();
  });

  it("shows positive trend for increase", () => {
    renderWithProviders(<MetricCard metric={METRIC} />);
    expect(screen.getByText(/12\.5%/)).toBeInTheDocument();
  });
});
