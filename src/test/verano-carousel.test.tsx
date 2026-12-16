import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { VeranoCarousel, veranoSlides } from "../components/verano-carousel";

afterEach(() => { cleanup(); vi.useRealTimers(); });
it("empieza por cale y continúa con las tres fotos nuevas en orden", () => {
  vi.useFakeTimers();
  render(<VeranoCarousel />);
  expect(veranoSlides).toHaveLength(4);
  expect(screen.getByRole("img")).toHaveAttribute("src", veranoSlides[0]?.image);
  for (const next of [1, 2, 3, 0]) {
    act(() => { vi.advanceTimersByTime(5000); });
    expect(screen.getByRole("img")).toHaveAttribute("src", veranoSlides[next]?.image);
  }
  fireEvent.click(screen.getByRole("button", { name: "Mostrar foto 3" }));
  act(() => { vi.advanceTimersByTime(10000); });
  expect(screen.getByRole("img")).toHaveAttribute("src", veranoSlides[2]?.image);
});
