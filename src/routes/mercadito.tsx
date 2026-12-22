import { createFileRoute } from "@tanstack/react-router";
import { WhatsAppIcon, whatsappUrl } from "../components/site-shell";
import { ArrowRight } from "lucide-react";
import sea from "../assets/mercadito-costa-panoramica.png.asset.json";
import remera from "../assets/remera-sin-distintivo.png.asset.json";
import buzo from "../assets/buzo-sin-distintivo.png.asset.json";
import piluso from "../assets/piluso-sin-distintivo.png.asset.json";
import gorra from "../assets/gorra-sin-distintivo.png.asset.json";
import water from "../assets/mercadito-olas.jpg.asset.json";

const products = [
  { name: "Remera A La Deriva", description: "Comodidad y estilo para tus aventuras.", image: remera, alt: "Remera A La Deriva junto al mar", width: 451, height: 248 },
  { name: "Buzo con Capucha", description: "Abrigo liviano, espíritu viajero.", image: buzo, alt: "Buzo con capucha en la playa", width: 451, height: 248 },
  { name: "Piluso Profundo Sueño", description: "Protección y estilo en la playa.", image: piluso, alt: "Indumentaria Profundo Sueño junto al mar", width: 451, height: 232 },
  { name: "Gorra Trucker", description: "Un clásico de A La Deriva.", image: gorra, alt: "Accesorios A La Deriva para disfrutar al aire libre", width: 451, height: 232 },
];

export const Route = createFileRoute("/mercadito")({
  head: () => ({ meta: [
    { title: "Mercadito | A La Deriva Viajes" },
    { name: "description", content: "Esta colección nace de nuestra conexión con el mar, de las aventuras compartidas y de esa sensación de libertad que nos regala el agua. Prendas y accesorios para llevar un poquito de A la Deriva con vos, dentro y fuera del agua." },
    { property: "og:title", content: "Mercadito | A La Deriva Viajes" },
    { property: "og:description", content: "Esta colección nace de nuestra conexión con el mar, de las aventuras compartidas y de esa sensación de libertad que nos regala el agua. Prendas y accesorios para llevar un poquito de A la Deriva con vos, dentro y fuera del agua." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Market,
});

function ProductContact({ name }: { name: string }) {
  const href = "https://wa.me/5491154976159?text=" + encodeURIComponent(`¡Hola A La Deriva! Quiero consultar disponibilidad, talles y formas de entrega de ${name}.`);
  return <a className="pill-button primary-button market-product-button" href={href} target="_blank" rel="noreferrer" aria-label={`Consultar por WhatsApp: ${name}`}><WhatsAppIcon size={20} /><span>Consultar por WhatsApp</span><ArrowRight size={18} /></a>;
}

function Market() {
  return <main className="market-page">
    <section className="market-hero">
      <img className="market-hero-photo" src={sea.url} width={2160} height={720} fetchPriority="high" alt="Dos viajeros con remeras A La Deriva sobre las rocas frente al mar al atardecer" />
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
        <div className="market-product-info"><div><h3>{product.name}</h3><p>{product.description}</p></div><ProductContact name={product.name} /></div>
      </article>)}</div>
    </section>
    <section className="contact-strip market-contact">
      <img src={water.url} width={85} height={72} loading="lazy" alt="" />
      <div className="page-width contact-inner"><div className="contact-copy"><h2>¿Te gustó algún producto?</h2><p>Escribinos por WhatsApp y te contamos disponibilidad,<br />talles y formas de entrega.</p></div><a className="pill-button contact-button" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={29} />Contactanos por WhatsApp<ArrowRight size={20} /></a></div>
    </section>
  </main>;
}