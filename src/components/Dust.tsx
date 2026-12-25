/** Gold sparkles drifting down both edges of the page, clear of faces and words. Positions are fixed so the prebuilt page matches. */
const specks = Array.from({ length: 12 }, (_, i) => ({
  left: `${(i % 2 ? 93 : 1) + ((i * 7) % 6)}%`,
  fontSize: 8 + ((i * 5) % 9),
  animationDuration: `${16 + ((i * 7) % 12)}s`,
  animationDelay: `${-((i * 11) % 28)}s`,
}));

export default function Dust() {
  return (
    <div className="dust" aria-hidden="true">
      {specks.map((style, i) => (
        <i key={i} style={style}>
          ✦
        </i>
      ))}
    </div>
  );
}
