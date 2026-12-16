import { MdqCarousel } from "./mdq-carousel";
import first from "../assets/verano-caleta.jpeg.asset.json";

export const veranoSlides = [
  { image: first.url, alt: "Nadadores con boyas entrando al mar en La Caleta", width: 1196, height: 673, desktopPosition: "center center", mobilePosition: "52% center" },
];

export function VeranoCarousel() {
  return <MdqCarousel slides={veranoSlides} label="Fotos de Verano en Argentina" />;
}