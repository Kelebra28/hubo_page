import Image, { type StaticImageData } from "next/image";

export function HeroImage({ src }: { src: StaticImageData }) {
  return <Image src={src} alt="" fill preload placeholder="blur" fetchPriority="high" sizes="100vw" quality={60} className="hero-image" />;
}
