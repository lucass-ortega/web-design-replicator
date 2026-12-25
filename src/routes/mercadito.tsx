import { createFileRoute } from "@tanstack/react-router";
import { WhatsAppIcon, whatsappUrl } from "../components/site-shell";
import { ArrowRight } from "lucide-react";
const sea = { url: "/images/mercadito-remera-profundo-sueno.jpeg" };
const seaWide = { url: "/images/mercadito-paisaje-extendido.png" };
const remera = { url: "/images/remera-sin-distintivo.png" };
const buzo = { url: "/images/buzo-sin-distintivo.png" };
const piluso = { url: "/images/piluso-sin-distintivo.png" };
const gorra = { url: "/images/gorra-sin-distintivo.png" };
const water = { url: "/images/mercadito-olas.jpg" };

const products = [
  { name: "Remera A La Deriva", image: remera, alt: "Remera A La Deriva junto al mar", width: 451, height: 248 },
  { name: "Gorra con visera", image: buzo, alt: "Gorra con visera A La Deriva en la playa", width: 451, height: 248 },
  { name: "Buzo con capucha", image: piluso, alt: "Buzo con capucha Profundo Sueño junto al mar", width: 451, height: 232 },
  { name: "Gorro australiano", image: gorra, alt: "Gorro australiano A La Deriva junto al mar", width: 451, height: 232 },
];

export const Route = createFileRoute("/mercadito")({
  head: () => ({ meta: [
    { title: "Mercadito | A La Deriva" },
    { name: "description", content: "Esta colección nace de nuestra conexión con el mar, de las aventuras compartidas y de esa sensación de libertad que nos regala el agua. Prendas y accesorios para llevar un poquito de A la Deriva con vos, dentro y fuera del agua." },
    { property: "og:title", content: "Mercadito | A La Deriva" },
    { property: "og:description", content: "Esta colección nace de nuestra conexión con el mar, de las aventuras compartidas y de esa sensación de libertad que nos regala el agua. Prendas y accesorios para llevar un poquito de A la Deriva con vos, dentro y fuera del agua." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Market,
});

function ProductContact({ name }: { name: string }) {
  const href = "https://wa.me/5491154976159?text=" + encodeURIComponent(`¡Hola A La Deriva! Quiero consultar disponibilidad, talles y formas de entrega de ${name}.`);
  return <a className="pill-button primary-button market-product-button" href={href} target="_blank" rel="noreferrer" aria-label={`Consultá por WhatsApp: ${name}`}><WhatsAppIcon size={20} /><span>Consultá por WhatsApp</span><ArrowRight size={18} /></a>;
}

function Market() {
  return <main className="market-page">
    <section className="market-hero">
      <picture><source media="(min-width: 761px)" srcSet={seaWide.url} width={3840} height={1024} /><img className="market-hero-photo" src={sea.url} width={960} height={1280} fetchPriority="high" alt="Persona de espaldas con la remera Profundo como un sueño, sentada en la playa frente al mar" /></picture>
      <div className="market-hero-wash" />
      <div className="page-width market-hero-copy">
        <h1>PROFUNDO COMO UN SUEÑO</h1><div className="paint-stroke" />
        <p className="market-intro">Esta colección nace de nuestra conexión con el mar, de las aventuras compartidas y de esa sensación de libertad que nos regala el agua. Prendas y accesorios para llevar un poquito de A la Deriva con vos, dentro y fuera del agua.</p>
        <a className="pill-button primary-button" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={22} />Consultá por WhatsApp<ArrowRight size={20} /></a>
      </div>
    </section>
    <section className="page-width market-products">
      <div className="market-heading"><h2>Productos</h2></div>
      <div className="market-product-grid">{products.map((product) => <article className="market-product" key={product.name}>
        <img src={product.image.url} width={product.width} height={product.height} loading="lazy" alt={product.alt} />
        <div className="market-product-info"><div><h3>{product.name}</h3></div><ProductContact name={product.name} /></div>
      </article>)}</div>
    </section>
    <section className="contact-strip market-contact">
      <img src={water.url} width={85} height={72} loading="lazy" alt="" />
      <div className="page-width contact-inner"><div className="contact-copy"><h2>¿Te gustó algún producto?</h2><p>Escribinos por WhatsApp y te contamos disponibilidad,<br />talles y formas de entrega.</p></div><a className="pill-button contact-button" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={29} />Contactanos por WhatsApp<ArrowRight size={20} /></a></div>
    </section>
  </main>;
}