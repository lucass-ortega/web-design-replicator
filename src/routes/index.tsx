import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import homeSea from "../assets/inicio-mar.jpg.asset.json";
import homeUnderwater from "../assets/inicio-nado-submarino.jpg.asset.json";
import instagramCoast from "../assets/sunset.png.asset.json";
import instagramSummer from "../assets/verano-grupo-boyas.jpeg.asset.json";
import instagramBrazil from "../assets/angra-grupo.jpg.asset.json";
import instagramMdq from "../assets/mar-del-plata.png.asset.json";
import { proposals } from "../components/proposals";
import { ContactStrip, instagramUrl } from "../components/site-shell";

const homeSlidePositions = [
  { desktop: "center center", mobile: "40% center" },
  { desktop: "center 35%", mobile: "58% center" },
];

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({ meta: [{ title: "A La Deriva Viajes | Próximas aventuras costeras" }, { name: "description", content: "Viví la experiencia A La Deriva. Travesías y salidas grupales de aguas abiertas a los mejores destinos de Argentina y Brasil." }, { property: "og:title", content: "A La Deriva Viajes | Próximas aventuras costeras" }, { property: "og:description", content: "Travesías y salidas grupales de aguas abiertas a los mejores destinos de Argentina y Brasil." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  const [slide, setSlide] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const framing = homeSlidePositions[slide] ?? homeSlidePositions[0]!;
  return (
    <main>
      <section className="summer-hero" aria-label="Próximas aventuras">
        <img className="scene-image carousel-framed-image" style={{ "--slide-position": framing.desktop, "--slide-mobile-position": framing.mobile } as CSSProperties} src={slide === 0 ? homeSea.url : homeUnderwater.url} alt={slide === 0 ? "Nadador con boya naranja en el mar al atardecer" : "Nadadora con antiparras bajo el agua cristalina"} width={slide === 0 ? 1070 : 1600} height={slide === 0 ? 600 : 1200} fetchPriority="high" />
        <div className="hero-shade" />
        <div className="hero-copy page-width">
          <h1>Viví la experiencia<br />A La Deriva</h1>
          <div className="paint-stroke hero-stroke" />
          <p className="hero-description">Travesías y salidas grupales de aguas abiertas<br />a los mejores destinos de Argentina y Brasil</p>
          <a className="pill-button primary-button" href="#propuestas">Ver próximas actividades <ArrowRight size={20} /></a>
        </div>
        {ready && <><button className="slide-arrow previous" aria-label="Anterior imagen" onClick={() => setSlide(slide === 0 ? 1 : 0)}><ChevronLeft /></button><button className="slide-arrow next" aria-label="Siguiente imagen" onClick={() => setSlide(slide === 0 ? 1 : 0)}><ChevronRight /></button></>}
        <div className="slide-dots"><button aria-label="Mostrar nadador al atardecer" aria-pressed={slide === 0} onClick={() => setSlide(0)} /><button aria-label="Mostrar nadadora bajo el agua" aria-pressed={slide === 1} onClick={() => setSlide(1)} /></div>
      </section>
      <section id="propuestas" className="proposals-section">
        <div className="page-width"><header className="section-heading"><h2>Próximos destinos y experiencias</h2><div className="paint-stroke" /></header>
          <div className="proposal-list">{proposals.map((proposal, index) => { return <article className={`proposal-card proposal-${index}`} key={proposal.slug}><img className="scene-image" src={proposal.image} alt={proposal.alt} width={2160} height={720} loading="lazy" /><div className="card-shade" /><div className="proposal-copy"><h3>{proposal.homeTitle}</h3>{proposal.month && <span className="month-label">{proposal.month}</span>}<p>{proposal.description}</p><Link className="pill-button outline-button" to="/aventuras/$destino" params={{ destino: proposal.slug }}>Conocé más <ArrowRight size={18} /></Link></div></article>; })}</div>
        </div>
      </section>
      <ContactStrip />
      <section className="instagram-banner" aria-labelledby="instagram-banner-title">
        <img className="instagram-backdrop" src={instagramCoast.url} alt="" width={2048} height={715} loading="lazy" />
        <div className="instagram-overlay" />
        <div className="page-width instagram-layout">
          <div className="instagram-polaroids" aria-label="Destinos y experiencias de A La Deriva">
            <figure><img src={instagramSummer.url} alt="Nadadores con boyas en La Caleta" width={1280} height={720} loading="lazy" /></figure>
            <figure><img src={instagramBrazil.url} alt="Grupo de nadadores en la playa de Angra" width={961} height={479} loading="lazy" /></figure>
            <figure><img src={instagramMdq.url} alt="Costa de Mar del Plata" width={2160} height={720} loading="lazy" /></figure>
          </div>
          <div className="instagram-heading">
            <a className="instagram-banner-link" href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Abrir el Instagram de A La Deriva"><Instagram aria-hidden="true" strokeWidth={1.8} /></a>
            <div><h2 id="instagram-banner-title">¡SEGUINOS EN INSTAGRAM!</h2><div className="paint-stroke" aria-hidden="true" /></div>
          </div>
          <div className="instagram-invitation">
            <p>Viví los viajes, experiencias y próximos destinos en nuestro Instagram.</p>
            <a className="pill-button instagram-profile-button" href={instagramUrl} target="_blank" rel="noreferrer">@aladerivaviajes <ArrowRight size={22} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
