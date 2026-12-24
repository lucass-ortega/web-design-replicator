import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

describe("Mapa de La Caleta", () => {
  it("usa una inserción sin clave y conserva el enlace oficial en otra pestaña", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/aventuras/verano-argentina"] }),
      context: { queryClient: new QueryClient() },
      defaultPreload: false,
    });
    await router.load();
    render(<RouterProvider router={router} />);

    const card = await screen.findByRole("complementary", { name: "Ubicación de La Caleta" });
    const iframe = within(card).getByTitle("Mapa de La Caleta, Mar Chiquita");
    const url = new URL(iframe.getAttribute("src") ?? "");
    expect(url.origin).toBe("https://www.google.com");
    expect(url.searchParams.get("output")).toBe("embed");
    expect(url.searchParams.get("q")).toBe("La Caleta, Mar Chiquita, Provincia de Buenos Aires, Argentina");
    expect(url.searchParams.has("key")).toBe(false);
    expect(url.pathname).not.toContain("/v1/");
    expect(iframe).toHaveAttribute("loading", "lazy");
    expect(iframe).toHaveAttribute("allowfullscreen");
    expect(iframe).toHaveAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    const link = within(card).getByRole("link", { name: "Ver La Caleta en Google Maps ↗" });
    expect(link).toHaveAttribute("href", "https://maps.app.goo.gl/eGrrCRFssypVx4Pn8");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
    expect(link.getAttribute("rel")).toContain("noreferrer");
  });
});