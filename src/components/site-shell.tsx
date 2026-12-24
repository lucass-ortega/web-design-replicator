import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Facebook, Instagram, Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
const brand = { url: "/images/a-la-deriva-logo-oficial.png" };
const mdq = { url: "/images/costa-mar-del-plata.png" };

export const whatsappUrl = "https://wa.me/5491154976159?text=" + encodeURIComponent("¡Hola A La Deriva! Quiero conocer las próximas actividades y planificar mi viaje.");
export const facebookUrl = "https://www.facebook.com/profile.php?id=61590851090695";
export const instagramUrl = "https://www.instagram.com/aladeriva.viajes/?h";
export function WhatsAppIcon({ size = 24 }: { size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.8A8.5 8.5 0 1 1 20.5 11.7Z" /><path d="M8 7.5c-.7.4-.7 1.7-.2 2.8 1 2.4 3 4.3 5.5 5.2 1.3.5 2.5 0 2.9-.8l-2.5-1.5-1.1 1c-1.5-.7-2.8-2-3.4-3.4l.8-1.1L8.8 7.4Z" /></svg>; }
function Navigation({ onNavigate }: { onNavigate: () => void }) { return <><Link to="/quienes-somos" onClick={onNavigate}>¿Quiénes somos?</Link><Link to="/aventuras/$destino" params={{ destino: "verano-argentina" }} onClick={onNavigate}>Verano en La Caleta</Link><Link to="/aventuras/$destino" params={{ destino: "brasil-2027" }} onClick={onNavigate}>Brasil</Link><Link to="/aventuras/$destino" params={{ destino: "travesias-mdq" }} onClick={onNavigate}>Mar del Plata</Link><Link to="/mercadito" onClick={onNavigate}>Mercadito</Link></>; }
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const overPhoto = pathname === "/" || pathname.startsWith("/aventuras/");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const transparent = overPhoto && !scrolled && !open;
  return <header className={transparent ? "site-header is-transparent" : "site-header"}><div className="page-width header-inner"><Link to="/" className="brand-link" aria-label="A La Deriva — Inicio"><img src={brand.url} width={142} height={87} alt="A La Deriva" /></Link><div className="header-right"><div className="social-top"><a className="social-link" href={facebookUrl} target="_blank" rel="noopener noreferrer" title="Facebook de A La Deriva" aria-label="Facebook de A La Deriva"><Facebook size={19} aria-hidden="true" /></a><a className="social-link" href={instagramUrl} target="_blank" rel="noreferrer" title="Instagram de A La Deriva"><Instagram size={19} aria-hidden="true" /></a><span className="social-divider" /><a href="mailto:hola@aladeriva.com.ar"><Mail size={21} /> hola@aladeriva.com.ar</a></div><nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal"><Navigation onNavigate={() => setOpen(false)} /></nav></div><button className="menu-toggle" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header>;
}
export function ContactStrip() { return <section className="contact-strip"><img src={mdq.url} width={2160} height={720} loading="lazy" alt="" /><div className="page-width contact-inner"><div className="contact-copy"><h2>¿Querés nadar en el mar?</h2><p>Escribinos y empezá a planificar tu experiencia #aladeriva.</p></div><a className="pill-button contact-button" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={29} /> Contactanos por WhatsApp <ArrowRight size={20} /></a></div></section>; }
export function SiteFooter() { return <footer className="site-footer"><div className="page-width"><div className="footer-grid"><Link to="/" className="footer-brand" aria-label="A La Deriva — Inicio"><img src={brand.url} width={142} height={87} alt="A La Deriva" /></Link><div className="footer-sections"><h3>Secciones</h3><nav aria-label="Secciones del sitio"><Navigation onNavigate={() => {}} /></nav></div><div className="footer-contact"><h3>Contacto</h3><a href="mailto:hola@aladeriva.com.ar"><Mail size={20} /> hola@aladeriva.com.ar</a><div className="footer-social"><a href={instagramUrl} target="_blank" rel="noreferrer" title="Instagram de A La Deriva" aria-label="Instagram de A La Deriva"><Instagram aria-hidden="true" /></a><a href={facebookUrl} target="_blank" rel="noopener noreferrer" title="Facebook de A La Deriva" aria-label="Facebook de A La Deriva"><Facebook aria-hidden="true" /></a></div></div></div><p className="copyright">© 2026 A La Deriva. Todos los derechos reservados.</p></div><a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp"><WhatsAppIcon size={34} /></a></footer>; }