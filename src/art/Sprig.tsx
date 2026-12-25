const leaves = [
  '54 55) rotate(31) scale(.93', '45 104) rotate(-14) scale(.82', '48 134) rotate(47) scale(.8',
  '71 186) rotate(-45', '102 212) rotate(-79) scale(1.18', '107 190) rotate(54) scale(.92',
  '144 231) rotate(3) scale(.82',
];
const blooms = [
  '83 63) scale(.64', '21 110) rotate(16) scale(.54', '70 153) rotate(15) scale(1.25',
  '109 124) scale(.72', '92 202) rotate(20) scale(.86',
];

export default function Sprig({ className = '' }: { className?: string }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 160 245" aria-hidden="true">
      <path
        className="sprig-stem"
        pathLength={1}
        d="M146 232Q17 201 54 45M70 187Q24 159 15 103M49 142Q93 96 85 67M99 211Q114 179 103 144"
        fill="none"
        stroke="#B88A2D"
        strokeWidth="1.6"
      />
      {leaves.map((place, i) => (
        <g key={place} transform={`translate(${place})`}>
          <use className="sprig-bud" style={{ transitionDelay: `${0.25 + i * 0.07}s` }} href="#leaf" />
        </g>
      ))}
      {blooms.map((place, i) => (
        <g key={place} transform={`translate(${place})`}>
          <use className="sprig-bud" style={{ transitionDelay: `${0.6 + i * 0.12}s` }} href="#bloom" />
        </g>
      ))}
    </svg>
  );
}
