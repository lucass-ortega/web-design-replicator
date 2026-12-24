import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BrasilCarousel, brasilSlides } from "../components/brasil-carousel";
const first = { url: "/images/angra-nado.jpg" };
const second = { url: "/images/angra-tabla.jpg" };
const third = { url: "/images/angra-grupo.jpg" };
const fourth = { url: "/images/angra-buceo.jpeg" };
const fifth = { url: "/images/angra-travesia.jpg" };

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
describe("Carrusel de Brasil", () => {
  it("muestra 38, 36, 128, buceo y 99 en orden y vuelve al inicio", () => {
    vi.useFakeTimers();
    render(<BrasilCarousel />);
    expect(screen.getByRole("img")).toHaveAttribute("src", first.url);
    for (const image of [second.url, third.url, fourth.url, fifth.url, first.url]) {
      act(() => { vi.advanceTimersByTime(5000); });
      expect(screen.getByRole("img")).toHaveAttribute("src", image);
    }
  });
  it("pausa la reproducción al seleccionar una foto y permite reanudar", () => {
    vi.useFakeTimers();
    render(<BrasilCarousel />);
    fireEvent.click(screen.getByRole("button", { name: "Mostrar foto 5" }));
    act(() => { vi.advanceTimersByTime(10000); });
    expect(screen.getByRole("img")).toHaveAttribute("src", fifth.url);
    fireEvent.click(screen.getByRole("button", { name: "Reproducir" }));
    act(() => { vi.advanceTimersByTime(5000); });
    expect(screen.getByRole("img")).toHaveAttribute("src", first.url);
  });
  it("empieza pausado cuando se prefiere movimiento reducido", () => {
    vi.useFakeTimers();
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({ ...original(query), matches: true }));
    render(<BrasilCarousel />);
    act(() => { vi.advanceTimersByTime(10000); });
    expect(screen.getByRole("img")).toHaveAttribute("src", brasilSlides[0]?.image);
    expect(screen.getByRole("button", { name: "Reproducir" })).toBeVisible();
  });
});