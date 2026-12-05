import Image, { type StaticImageData } from "next/image";

export function VisualGrid({ images }: { images: { src: StaticImageData; alt: string }[] }) {
  return (
    <section className="section section-visual-showcase">
      <div className="container">
        <div className="visual-grid">
          {images.map(({ src, alt }) => (
            <article className="visual-card reveal" key={alt}>
              <Image src={src} alt={alt} placeholder="blur" sizes="(max-width: 980px) 100vw, 400px" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
