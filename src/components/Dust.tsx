/** A few gold sparkles drifting over the whole page. Positions are fixed so the prebuilt page matches. */
const specks = Array.from({ length: 12 }, (_, i) => ({
  left: `${(i * 41 + 7) % 97}%`,
  fontSize: 8 + ((i * 5) % 9),
  animationDuration: `${16 + ((i * 7) % 12)}s`,
  animationDelay: `${-((i * 11) % 28)}s`,
}));

export default function Dust() {
  return (
    <div className="dust" aria-hidden="true">
      {specks.map((style) => (
        <i key={style.left} style={style}>
          ✦
        </i>
      ))}
    </div>
  );
}
