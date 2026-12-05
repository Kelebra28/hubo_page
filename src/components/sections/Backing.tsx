type Props = { eyebrow: string; title: string; text: string; badgeText: string };

export function Backing({ eyebrow, title, text, badgeText }: Props) {
  return (
    <section className="section exp-section">
      <div className="container exp-grid">
        <div className="reveal">
          <p className="section-mini-title">{eyebrow}</p>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="exp-badge-box reveal">
          <span className="exp-badge">Powered by eXp Realty México</span>
          <p>{badgeText}</p>
        </div>
      </div>
    </section>
  );
}
