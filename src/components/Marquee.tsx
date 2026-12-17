const words = ['VALORANT', 'CLIPES', 'MEMES', 'LIVES', 'PARCEIRO RIOT GAMES', 'STG JUNDIAÍ', 'BGS 2026', '379 MIL SEGUIDORES'];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((w, i) => (
          <span key={i} className="marquee__item">
            {w}
            <svg width="22" height="22" viewBox="0 0 40 40"><path d="M20 3 L24 16 L37 20 L24 24 L20 37 L16 24 L3 20 L16 16 Z" fill="#FFC400" stroke="#111" strokeWidth="3" strokeLinejoin="round" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}
