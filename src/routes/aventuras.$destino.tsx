import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { adventureDetails, proposals } from "../components/proposals";
import { ContactStrip, whatsappUrl, WhatsAppIcon } from "../components/site-shell";
import { MdqCarousel } from "../components/mdq-carousel";
import { BrasilCarousel } from "../components/brasil-carousel";
import { VeranoCarousel } from "../components/verano-carousel";

export const Route = createFileRoute("/aventuras/$destino")({
  loader: ({ params }) => { const proposal = proposals.find(p => p.slug === params.destino); if (!proposal) throw notFound(); return { slug: proposal.slug, title: proposal.title, image: proposal.image, alt: proposal.alt, month: proposal.month }; },
  head: ({ loaderData }) => { const detail = loaderData ? adventureDetails[loaderData.slug] : undefined; return { meta: [{ title: `${loaderData?.title ?? "Aventuras"} | A La Deriva` }, { name: "description", content: detail?.description ?? "Conocé nuestras propuestas y planificá tu próxima aventura con A La Deriva." }, { property: "og:title", content: `${loaderData?.title ?? "Aventuras"} | A La Deriva` }, { property: "og:description", content: detail?.description ?? "Viajes grupales y experiencias costeras." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, ...(loaderData ? [{ property: "og:image", content: loaderData.image }, { name: "twitter:image", content: loaderData.image }] : [])] }; },
  component: Adventure,
  notFoundComponent: () => <div className="info-page page-width"><h1>No encontramos esta aventura</h1><Link to="/">Volver al inicio</Link></div>,
  errorComponent: () => <div className="info-page page-width"><h1>No pudimos cargar esta aventura</h1><Link to="/">Volver al inicio</Link></div>,
});
function Adventure() {
  const data = Route.useLoaderData();
  const proposal = proposals.find(p => p.slug === data.slug);
  const detail = adventureDetails[data.slug];
  const isSummer = data.slug === "verano-argentina";
  const content = <><h2>{detail?.title ?? "Tu próxima aventura empieza acá"}</h2>{detail?.subtitle && <p className="adventure-subtitle">{detail.subtitle}</p>}{detail ? detail.content : <><p>{proposal?.description}</p><p>Consultanos para conocer las próximas salidas, el itinerario y la disponibilidad.</p></>}<a className="pill-button primary-button" href={whatsappUrl + encodeURIComponent(` Me interesa ${data.title}.`)} target="_blank" rel="noreferrer"><WhatsAppIcon /> {data.slug === "travesias-mdq" ? "Consultá por las clases" : "Consultá por este viaje"} <ArrowRight size={20} /></a></>;
  return <main><section className={"detail-hero mdq-hero"}>{data.slug === "travesias-mdq" ? <MdqCarousel key={data.slug} /> : data.slug === "brasil-2027" ? <BrasilCarousel key={data.slug} /> : <VeranoCarousel key={data.slug} />}<div className="hero-shade" /><div className="page-width detail-copy"><Link to="/" className="back-link"><ArrowLeft size={18} /> Volver al inicio</Link><h1>{data.title}</h1>{data.month && <span className="month-label">{data.month}</span>}</div></section><section className={`info-page page-width detail-content${isSummer ? " caleta-content" : ""}`}>
    {isSummer ? <><div className="caleta-copy">{content}</div><aside className="caleta-map-card" aria-label="Ubicación de La Caleta">
      <iframe title="Mapa de La Caleta, Mar Chiquita" src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY']}&q=${encodeURIComponent("La Caleta, Mar Chiquita, Buenos Aires, Argentina")}&zoom=14&language=es`} width="600" height="420" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      <a className="caleta-map-link" href="https://maps.app.goo.gl/eGrrCRFssypVx4Pn8" target="_blank" rel="noopener noreferrer"><MapPin size={20} aria-hidden="true" /><span>Ver La Caleta en Google Maps ↗</span></a>
    </aside></> : content}
  </section><ContactStrip /></main>;
}