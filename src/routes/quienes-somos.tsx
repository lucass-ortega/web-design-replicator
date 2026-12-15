import { createFileRoute } from "@tanstack/react-router";
import { ContactStrip } from "../components/site-shell";
import caroydami from "../assets/caroydami-playa.jpg.asset.json";

export const Route = createFileRoute("/quienes-somos")({
  head: () => ({
    meta: [
      { title: "¿Quiénes somos? | A La Deriva Viajes" },
      {
        name: "description",
        content:
          "Conocé a Caro y Dami, creadores de A La Deriva: comunidad, mar y aguas abiertas.",
      },
      { property: "og:title", content: "¿Quiénes somos? | A La Deriva Viajes" },
      {
        property: "og:description",
        content:
          "Somos Caro y Dami, dos apasionados del mar y las aguas abiertas, creadores de A la Deriva.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main>
      <section className="info-page page-width">
        <div className="about-grid">
          <div className="about-copy">
            <h1>¿Quiénes somos?</h1>
            <p>
              Somos Caro y Dami, dos apasionados del mar y las aguas abiertas,
              creadores de A la Deriva.
            </p>
            <p>
              Nos une el amor por el agua, el espíritu aventurero y las ganas de
              compartir todo lo que el mar nos regala.
            </p>
            <p>
              Creamos este espacio para conectar personas, descubrir nuevos
              lugares y vivir experiencias donde nadar es mucho más que un
              deporte: es encontrarnos, explorar, desafiar nuestros límites y
              disfrutar en comunidad.
            </p>
            <p>
              Nos gusta estar ahí, en el agua, acompañando cada brazada y
              haciendo que cada experiencia sea única.
            </p>
            <p>
              Creemos que el mar se disfruta mucho más cuando se comparte.
            </p>
            <p>
              💙 Nuestra esencia se apoya en dos pilares: hacer comunidad y
              cuidarnos en cada experiencia. Porque en A la Deriva nadamos
              juntos, disfrutamos juntos y, sobre todo, nos cuidamos.
            </p>
          </div>
          <figure className="about-photo">
            <img
              src={caroydami.url}
              alt="Caro y Dami en el agua, con una tabla de rescate, al borde del mar"
              width={1117}
              height={632}
            />
          </figure>
        </div>
      </section>
      <ContactStrip />
    </main>
  );
}
