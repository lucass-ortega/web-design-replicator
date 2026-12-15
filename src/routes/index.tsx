import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BusFront, ChevronLeft, ChevronRight, Palmtree, ShieldCheck, Sun, UsersRound, Waves } from "lucide-react";
import sunset from "../assets/sunset.png.asset.json";
import { proposals } from "../components/proposals";
import { ContactStrip } from "../components/site-shell";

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
  const features = [
    { icon: BusFront, title: "Viajes grupales", text: <>Transporte seguro<br />y coordinado</> },
    { icon: Palmtree, title: "Experiencias únicas", text: <>Playa, naturaleza<br />y aventura</> },
    { icon: UsersRound, title: "Comunidad", text: <>Viajá con gente<br />que comparte tu pasión</> },
    { icon: ShieldCheck, title: "Organización y respaldo", text: <>Acompañamiento<br />en todo el viaje</> },
  ];
  return (
    <main>
      <section className="summer-hero" aria-label="Próximas aventuras">
        <img className="scene-image" src={slide === 0 ? sunset.url : proposals[1]!.image} alt="Playa y océano al atardecer" width={2160} height={720} fetchPriority="high" />
        <div className="hero-shade" />
        <div className="hero-copy page-width">
          <h1>Viví la experiencia<br />A La Deriva</h1>
          <div className="paint-stroke hero-stroke" />
          <p className="hero-description">Travesías y salidas grupales de aguas abiertas<br />a los mejores destinos de Argentina y Brasil</p>
          <a className="pill-button primary-button" href="#propuestas">Ver próximas actividades <ArrowRight size={20} /></a>
        </div>
        {ready && <><button className="slide-arrow previous" aria-label="Anterior imagen" onClick={() => setSlide(slide === 0 ? 1 : 0)}><ChevronLeft /></button><button className="slide-arrow next" aria-label="Siguiente imagen" onClick={() => setSlide(slide === 0 ? 1 : 0)}><ChevronRight /></button></>}
        <div className="slide-dots"><button aria-label="Mostrar verano en Argentina" aria-pressed={slide === 0} onClick={() => setSlide(0)} /><button aria-label="Mostrar Brasil" aria-pressed={slide === 1} onClick={() => setSlide(1)} /></div>
      </section>
      <section className="benefits" aria-label="Por qué viajar con nosotros"><div className="page-width benefits-grid">{features.map(({ icon: Icon, title, text }) => <div className="benefit" key={title}><Icon size={42} strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p></div>)}</div></section>
      <section id="propuestas" className="proposals-section">
        <div className="page-width"><header className="section-heading"><p className="eyebrow">NUESTRAS · PROPUESTAS</p><h2>Próximos destinos y experiencias</h2><div className="paint-stroke" /></header>
          <div className="proposal-list">{proposals.map((proposal, index) => { const Icon = index === 0 ? Sun : index === 1 ? Palmtree : Waves; return <article className={`proposal-card proposal-${index}`} key={proposal.slug}><img className="scene-image" src={proposal.image} alt={proposal.alt} width={2160} height={720} loading="lazy" /><div className="card-shade" /><Icon className="proposal-icon" size={46} strokeWidth={1.3} /><div className="proposal-copy"><h3>{proposal.homeTitle}</h3>{proposal.month && <span className="month-label">{proposal.month}</span>}<p>{proposal.description}</p><Link className="pill-button outline-button" to="/aventuras/$destino" params={{ destino: proposal.slug }}>Conocé más <ArrowRight size={18} /></Link></div></article>; })}</div>
        </div>
      </section>
      <ContactStrip />
    </main>
  );
}
