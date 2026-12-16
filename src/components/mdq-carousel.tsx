import { useEffect, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import first from "../assets/mdq-nado-grupal.jpg.asset.json";
import second from "../assets/mdq-comunidad-playa.jpg.asset.json";
import third from "../assets/mdq-entrenamiento-mar.jpg.asset.json";
import fourth from "../assets/mdq-abrazo-agua.jpg.asset.json";

export const mdqSlides = [
  { image: first.url, alt: "Grupo de nadadores en el mar de Mar del Plata", width: 1125, height: 624, desktopPosition: "center center", mobilePosition: "52% center" },
  { image: second.url, alt: "Comunidad de aguas abiertas reunida en la playa", width: 1920, height: 1280, desktopPosition: "center 60%", mobilePosition: "50% center" },
  { image: third.url, alt: "Entrenamiento de aguas abiertas con tabla de seguridad", width: 1132, height: 643, desktopPosition: "center center", mobilePosition: "46% center" },
  { image: fourth.url, alt: "Nadadores compartiendo un abrazo en el mar", width: 1114, height: 635, desktopPosition: "center center", mobilePosition: "43% center" },
];

export function MdqCarousel({ slides = mdqSlides, label = "Fotos de Travesías en MDQ" }: { slides?: typeof mdqSlides; label?: string }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!motion.matches);
    const onChange = () => { if (motion.matches) setPlaying(false); };
    motion.addEventListener("change", onChange);
    return () => motion.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    if (!playing || slides.length < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, [playing, slides.length]);
  function select(next: number) {
    setPlaying(false);
    setIndex((next + slides.length) % slides.length);
  }
  return <>
    <div className="mdq-carousel-images" aria-label={label}>
      {slides.map((slide, slideIndex) => <img key={slide.image} className={`scene-image mdq-carousel-image${slideIndex === index ? " is-active" : ""}`} style={{ "--slide-position": slide.desktopPosition, "--slide-mobile-position": slide.mobilePosition } as CSSProperties} src={slide.image} alt={slide.alt} width={slide.width} height={slide.height} fetchPriority={slideIndex === 0 ? "high" : "low"} aria-hidden={slideIndex !== index} />)}
    </div>
    {slides.length > 1 && <div className="mdq-carousel-controls">
      <button type="button" aria-label="Foto anterior" onClick={() => select(index - 1)}><ChevronLeft size={20} /></button>
      <div className="mdq-carousel-dots">{slides.map((slide, slideIndex) => <button type="button" key={slide.image} aria-label={`Mostrar foto ${slideIndex + 1}`} aria-pressed={index === slideIndex} onClick={() => select(slideIndex)} />)}</div>
      <button type="button" aria-label="Foto siguiente" onClick={() => select(index + 1)}><ChevronRight size={20} /></button>
      <button type="button" className="mdq-carousel-play" onClick={() => setPlaying((current) => !current)}>{playing ? <Pause size={18} /> : <Play size={18} />}{playing ? "Pausar" : "Reproducir"}</button>
    </div>}
  </>;
}