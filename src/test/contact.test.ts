import { describe, expect, it } from "vitest";
import { whatsappUrl } from "../components/site-shell";

describe("Contacto de A La Deriva", () => {
  it("dirige WhatsApp al número indicado por Lucas con código de país", () => {
    const url = new URL(whatsappUrl);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/5491154976159");
  });
});
