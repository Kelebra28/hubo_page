export function DarkBand({ eyebrow, title, items }: { eyebrow: string; title: string; items: string[] }) {
  return (
    <section className="section dark-band">
      <div className="container dark-band-grid">
        <div className="reveal">
          <p className="section-mini-title light">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <div className="dark-list reveal">
          <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
