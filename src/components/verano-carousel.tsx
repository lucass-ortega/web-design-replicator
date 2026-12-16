import { MdqCarousel } from "./mdq-carousel";
import first from "../assets/verano-caleta.jpeg.asset.json";
import second from "../assets/verano-olas.jpeg.asset.json";
import third from "../assets/verano-grupo-boyas.jpeg.asset.json";
import fourth from "../assets/verano-nado.jpg.asset.json";

export const veranoSlides = [
  { image: first.url, alt: "Nadadores con boyas entrando al mar en La Caleta", width: 1196, height: 673, desktopPosition: "center center", mobilePosition: "52% center" },
  { image: second.url, alt: "Nadadores disfrutando entre las olas de La Caleta", width: 1196, height: 673, desktopPosition: "center center", mobilePosition: "center center" },
  { image: third.url, alt: "Grupo de nadadores saliendo del mar con boyas de seguridad", width: 1280, height: 720, desktopPosition: "center 55%", mobilePosition: "center center" },
  { image: fourth.url, alt: "Nadador entrenando en aguas abiertas", width: 1113, height: 624, desktopPosition: "center center", mobilePosition: "center center" },
];

export function VeranoCarousel() {
  return <MdqCarousel slides={veranoSlides} label="Fotos de Verano en Argentina" />;
}