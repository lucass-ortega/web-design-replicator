import { MdqCarousel } from "./mdq-carousel";
const first = { url: "/images/angra-nado.jpg" };
const second = { url: "/images/angra-tabla.jpg" };
const third = { url: "/images/angra-grupo.jpg" };
const fourth = { url: "/images/angra-buceo.jpeg" };
const fifth = { url: "/images/angra-travesia.jpg" };

export const brasilSlides = [
  { image: first.url, alt: "Nadadores con boyas frente a las montañas de Angra", width: 879, height: 521, desktopPosition: "center 65%", mobilePosition: "35% center" },
  { image: second.url, alt: "Acompañamiento en tabla durante una salida de aguas abiertas", width: 1125, height: 634, desktopPosition: "center 25%", mobilePosition: "center center" },
  { image: third.url, alt: "Grupo de nadadores compartiendo el mar junto a la playa", width: 961, height: 479, desktopPosition: "center center", mobilePosition: "center center" },
  { image: fourth.url, alt: "Experiencia de buceo en las aguas de Angra", width: 1280, height: 1120, desktopPosition: "center 55%", mobilePosition: "center center" },
  { image: fifth.url, alt: "Travesía de nado con boyas en aguas cristalinas", width: 1131, height: 639, desktopPosition: "center center", mobilePosition: "center center" },
];

export function BrasilCarousel() {
  return <MdqCarousel slides={brasilSlides} label="Fotos de Brasil 2027" />;
}