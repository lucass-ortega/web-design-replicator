import argentina from "../assets/argentina.png.asset.json";
import brasil from "../assets/brasil.png.asset.json";
import mdq from "../assets/mar-del-plata.png.asset.json";

export const proposals = [
  { slug: "verano-argentina", title: "Verano del 2027 Argentina", homeTitle: <>Verano del 2027<br />Argentina</>, image: argentina.url, alt: "Dunas, pasarela de madera y bandera argentina frente al mar", description: <>Playas, viajes en grupo y la mejor<br />energía del verano.</>, month: "" },
  { slug: "brasil-2027", title: "Brasil 2027", homeTitle: <>Brasil 2027</>, image: brasil.url, alt: "Playa tropical de Brasil con palmeras y agua turquesa", description: <>Playas paradisíacas, excursiones<br />y una experiencia inolvidable.</>, month: "Noviembre" },
  { slug: "travesias-mdq", title: "Travesías en MDQ", homeTitle: <>Travesías en MDQ</>, image: mdq.url, alt: "Faro junto a la costa rocosa de Mar del Plata", description: <>Escapadas, actividades y experiencias<br />únicas en Mar del Plata.</>, month: "" },
];