import { describe, expect, it } from "vitest";
import { instagramUrl, whatsappUrl } from "../components/site-shell";

describe("Contacto de A La Deriva", () => {
  it("dirige WhatsApp al número indicado por Lucas con código de país", () => {
    const url = new URL(whatsappUrl);
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/5491154976159");
  });

  it("dirige el ícono de Instagram al perfil indicado por Lucas", () => {
    const url = new URL(instagramUrl);
    expect(url.origin).toBe("https://www.instagram.com");
    expect(url.pathname).toBe("/aladeriva.viajes/");
  });
});
