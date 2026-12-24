import { MdqCarousel } from "./mdq-carousel";
const first = { url: "/images/verano-caleta.jpeg" };
const second = { url: "/images/verano-olas.jpeg" };
const third = { url: "/images/verano-grupo-boyas.jpeg" };
const fourth = { url: "/images/verano-nado.jpg" };

export const veranoSlides = [
  { image: first.url, alt: "Nadadores con boyas entrando al mar en La Caleta", width: 1196, height: 673, desktopPosition: "center center", mobilePosition: "52% center" },
  { image: second.url, alt: "Nadadores disfrutando entre las olas de La Caleta", width: 1196, height: 673, desktopPosition: "center center", mobilePosition: "center center" },
  { image: third.url, alt: "Grupo de nadadores saliendo del mar con boyas de seguridad", width: 1280, height: 720, desktopPosition: "center 55%", mobilePosition: "center center" },
  { image: fourth.url, alt: "Nadador entrenando en aguas abiertas", width: 1113, height: 624, desktopPosition: "center center", mobilePosition: "center center" },
];

export function VeranoCarousel() {
  return <MdqCarousel slides={veranoSlides} label="Fotos de Verano en Argentina" />;
}