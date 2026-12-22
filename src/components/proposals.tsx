import argentina from "../assets/verano-caleta-nadadores-olas.jpeg.asset.json";
import brasil from "../assets/brasil-nadadores-boyas.jpg.asset.json";
import mdq from "../assets/mdq-banner-abrazo.jpg.asset.json";
import type { ReactNode } from "react";

export const adventureDetails: Record<string, { title: string; subtitle?: string; description: string; content: ReactNode }> = {
  "brasil-2027": {
    title: "ANGRA 2027 | Una experiencia a todo nado",
    subtitle: "29 de noviembre al 4 de diciembre",
    description: "Seis días de nado en Angra dos Reis, del 29 de noviembre al 4 de diciembre de 2027, con bautismo de buceo, alojamiento, comidas y traslados incluidos.",
    content: <>
      <p>Hay lugares que parecen hechos para perderse en el mar y experiencias que merecen vivirse en compañía.</p>
      <p>Te invitamos a descubrir Angra dos Reis durante seis días de aventura, exploración y conexión con el agua. Un paraíso de islas, playas y aguas cristalinas que vamos a recorrer nadando, descubriendo también el mundo submarino con un bautismo de buceo.</p>
      <p>Una experiencia pensada para disfrutar sin preocupaciones: alojamiento, comidas y traslados incluidos pero, sobre todo, muchas oportunidades para compartir nuestra pasión por el mar, conocer nuevos rincones y crear recuerdos junto a una comunidad que siente y vive las aguas abiertas.</p>
      <p>Seis días de nado. Todo el mar. Una misma pasión.</p>
      <p>🌊 Angra nos espera en 2027. ¿Venís a vivirlo?</p>
    </>,
  },
  "travesias-mdq": {
    title: "MAR DEL PLATA | Trips de Aguas Abiertas",
    subtitle: "Vos traés el grupo. Nosotros hacemos que la experiencia suceda",
    description: "Trips de aguas abiertas en Mar del Plata durante todo el año para grupos, con operativos de seguridad, entrenamientos guiados, alojamiento y logística.",
    content: <>
      <p>¿Sos profe de natación, entrenador o referente de un grupo? Te proponemos compartir un fin de semana diferente en el mar.</p>
      <p>Organizamos trips durante todo el año y nos ocupamos de preparar cada detalle: operativos de seguridad, entrenamientos guiados en aguas abiertas, alojamiento y logística, para que vos y tu grupo solo tengan que disfrutar de la experiencia.</p>
      <p>Una oportunidad para salir de la rutina, fortalecer los vínculos y llevar la pasión por la natación a las aguas abiertas.</p>
      <p>¿Traés a tu grupo? ¡El mar nos espera!</p>
    </>,
  },
  "verano-argentina": {
    title: "¡Este verano nos encontramos en el mar!",
    description: "Clases de aguas abiertas todas las mañanas durante enero y febrero en La Caleta, Mar Chiquita, con acompañamiento y seguridad.",
    content: <>
      <p>El agua nos espera y nosotros ya estamos preparando las mañanas de nado.</p>
      <p>Durante ENERO y FEBRERO tenemos clases de aguas abiertas todas las mañanas en La Caleta, Mar Chiquita. <a href="https://maps.app.goo.gl/eGrrCRFssypVx4Pn8" target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>Mirá la ubi</a></p>
      <p>Un espacio para entrenar, aprender, ganar confianza y disfrutar de nadar en el mar, con acompañamiento y seguridad en cada encuentro. Porque disfrutar del mar también es aprender a nadarlo con confianza y cuidado.</p>
      <p>🌊 Completá el formulario y reservá tu lugar.</p>
      <p><a href="https://forms.gle/MdZuhYtAxU2SLd2x9" target="_blank" rel="noreferrer" style={{ textDecoration: "underline", overflowWrap: "anywhere" }}>https://forms.gle/MdZuhYtAxU2SLd2x9</a></p>
      <p>¡Nos vemos en el agua!</p>
    </>,
  },
};

export const proposals = [
  { slug: "verano-argentina", title: "Verano en La Caleta", homeTitle: <>Verano en La Caleta</>, image: argentina.url, alt: "Nadadores con boyas rojas entre las olas de La Caleta", description: <>Clases de aguas abiertas para entrenar, aprender, ganar confianza y disfrutar de nadar en el mar.</>, month: "" },
  { slug: "brasil-2027", title: "Brasil 2027", homeTitle: <>Brasil 2027</>, image: brasil.url, alt: "Nadador en primer plano y grupo de nadadores con boyas de colores en Angra dos Reis", description: <>Seis días de nado en Angra dos Reis. Alojamiento, comidas, traslados, bautismo de buceo y una oportunidad única para compartir la pasión por el mar.</>, month: "Noviembre" },
  { slug: "travesias-mdq", title: "Travesías en MDQ", homeTitle: <>Travesías en MDQ</>, image: mdq.url, alt: "Tres nadadores abrazándose en el agua con boyas naranjas en Mar del Plata", description: <>Nos ocupamos de preparar cada detalle, para que vos y tu grupo solo tengan que disfrutar de la experiencia de llevar la pasión por la natación a las aguas abiertas.</>, month: "" },
];