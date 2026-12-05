import Image from "next/image";
import brandLogo from "@/assets/logo-hugo-basurto.jpeg";
import brokerLogo from "@/assets/logo_exp.jpeg";

type Props = { eyebrow: string; title: string; paragraphs: string[]; brandText: string; brokerText: string };

export function BrandTrust({ eyebrow, title, paragraphs, brandText, brokerText }: Props) {
  const cards = [
    { logo: brandLogo, alt: "Logo de Hugo Basurto Inmobiliaria", text: brandText },
    { logo: brokerLogo, alt: "Powered by eXp Realty", text: brokerText },
  ];
  return (
    <section className="section section-brand-trust-dark">
      <div className="container brand-trust-grid">
        <div className="brand-trust-copy brand-trust-copy-light reveal">
          <p className="section-mini-title section-mini-title-gold">{eyebrow}</p>
          <h2>{title}</h2>
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="brand-logo-cards reveal">
          {cards.map(({ logo, alt, text }) => (
            <article className="logo-card-dark" key={alt}>
              <div className="logo-card-plate"><Image src={logo} alt={alt} sizes="300px" /></div>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
