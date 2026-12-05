import Image from "next/image";

export function HeroImage({ src }: { src: string }) {
  return <Image src={src} alt="" fill preload fetchPriority="high" sizes="100vw" quality={60} className="hero-image" />;
}
