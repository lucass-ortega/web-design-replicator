import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { SiteFooter, instagramUrl } from "../components/site-shell";

describe("Instagram en el sitio", () => {
  it("el ícono del pie de página abre el perfil indicado por Lucas", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/"] }),
      context: { queryClient: new QueryClient() },
      defaultPreload: false,
    });
    await router.load();
    const { container } = render(<RouterProvider router={router}><SiteFooter /></RouterProvider>);

    const footer = container.querySelector("footer");
    expect(footer).not.toBeNull();
    const link = await within(footer as HTMLElement).findByRole("link", { name: "Instagram de A La Deriva" });
    expect(link).toHaveAttribute("href", instagramUrl);
    expect(link).toHaveAttribute("target", "_blank");
  });
});
