import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MdqCarousel, mdqSlides } from "../components/mdq-carousel";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
describe("Carrusel de Travesías en MDQ", () => {
  it("empieza por la primera foto y avanza por las cuatro en orden", () => {
    vi.useFakeTimers();
    render(<MdqCarousel />);
    expect(screen.getByRole("img")).toHaveAttribute("src", mdqSlides[0]?.image);
    for (const next of [1, 2, 3, 0]) {
      act(() => { vi.advanceTimersByTime(5000); });
      expect(screen.getByRole("img")).toHaveAttribute("src", mdqSlides[next]?.image);
    }
  });
  it("pausa al navegar manualmente y permite reanudar", () => {
    vi.useFakeTimers();
    render(<MdqCarousel />);
    fireEvent.click(screen.getByRole("button", { name: "Mostrar foto 3" }));
    act(() => { vi.advanceTimersByTime(10000); });
    expect(screen.getByRole("img")).toHaveAttribute("src", mdqSlides[2]?.image);
    fireEvent.click(screen.getByRole("button", { name: "Reproducir" }));
    act(() => { vi.advanceTimersByTime(5000); });
    expect(screen.getByRole("img")).toHaveAttribute("src", mdqSlides[3]?.image);
  });
  it("no inicia automáticamente con movimiento reducido", () => {
    vi.useFakeTimers();
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({ ...original(query), matches: true }));
    render(<MdqCarousel />);
    act(() => { vi.advanceTimersByTime(10000); });
    expect(screen.getByRole("img")).toHaveAttribute("src", mdqSlides[0]?.image);
    expect(screen.getByRole("button", { name: "Reproducir" })).toBeVisible();
  });
});