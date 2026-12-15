import argentina from "../assets/argentina.png.asset.json";
import brasil from "../assets/brasil.png.asset.json";
import mdq from "../assets/mar-del-plata.png.asset.json";
import type { ReactNode } from "react";

export const adventureDetails: Record<string, { title: string; description: string; content: ReactNode }> = {
  "verano-argentina": {
    title: "¡Este verano nos encontramos en el mar!",
    description: "Clases de aguas abiertas todas las mañanas durante enero y febrero en La Caleta, Mar Chiquita, con acompañamiento y seguridad.",
    content: <>
      <p>El agua nos espera y nosotros ya estamos preparando las mañanas de nado.</p>
      <p>Durante ENERO y FEBRERO tenemos clases de aguas abiertas todas las mañanas en La Caleta, Mar Chiquita. <a href="https://maps.app.goo.gl/eGrrCRFssypVx4Pn8" target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>Mirá la ubi</a></p>
      <p>Un espacio para entrenar, aprender, ganar confianza y disfrutar de nadar en el mar, con acompañamiento y seguridad en cada encuentro. Porque disfrutar del mar también es aprender a nadarlo con confianza y cuidado.</p>
      <p>💙 Completá el formulario y reservá tu lugar.</p>
      <p><a href="https://forms.gle/MdZuhYtAxU2SLd2x9" target="_blank" rel="noreferrer" style={{ textDecoration: "underline", overflowWrap: "anywhere" }}>https://forms.gle/MdZuhYtAxU2SLd2x9</a></p>
      <p>¡Nos vemos en el agua!</p>
    </>,
  },
};

export const proposals = [
  { slug: "verano-argentina", title: "Verano del 2027 Argentina", homeTitle: <>Verano del 2027<br />Argentina</>, image: argentina.url, alt: "Dunas, pasarela de madera y bandera argentina frente al mar", description: <>Playas, viajes en grupo y la mejor<br />energía del verano.</>, month: "" },
  { slug: "brasil-2027", title: "Brasil 2027", homeTitle: <>Brasil 2027</>, image: brasil.url, alt: "Playa tropical de Brasil con palmeras y agua turquesa", description: <>Playas paradisíacas, excursiones<br />y una experiencia inolvidable.</>, month: "Noviembre" },
  { slug: "travesias-mdq", title: "Travesías en MDQ", homeTitle: <>Travesías en MDQ</>, image: mdq.url, alt: "Faro junto a la costa rocosa de Mar del Plata", description: <>Escapadas, actividades y experiencias<br />únicas en Mar del Plata.</>, month: "" },
];