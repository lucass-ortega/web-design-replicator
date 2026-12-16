import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { VeranoCarousel } from "../components/verano-carousel";
import first from "../assets/verano-caleta.jpeg.asset.json";

afterEach(() => { cleanup(); vi.useRealTimers(); });
it("muestra cale como primera foto sin controles ni cambios hasta recibir las demás", () => {
  vi.useFakeTimers();
  render(<VeranoCarousel />);
  expect(screen.getByRole("img")).toHaveAttribute("src", first.url);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
  act(() => { vi.advanceTimersByTime(15000); });
  expect(screen.getAllByRole("img")).toHaveLength(1);
  expect(screen.getByRole("img")).toHaveAttribute("src", first.url);
  expect(vi.getTimerCount()).toBe(0);
});