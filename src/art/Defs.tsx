/** Gradients and small shapes shared by every illustration. Rendered once, near the top of the page. */
export default function Defs() {
  return (
    <svg width="0" height="0" className="defs" aria-hidden="true">
      <defs>
        <radialGradient id="aura">
          <stop stopColor="#E5B842" stopOpacity=".38" />
          <stop offset="1" stopColor="#B88A2D" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="burst">
          <stop stopColor="#FFF6D6" stopOpacity=".95" />
          <stop offset=".25" stopColor="#F7D774" stopOpacity=".55" />
          <stop offset="1" stopColor="#E5B842" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="silk">
          <stop stopColor="#dbc9aa" />
          <stop offset=".29" stopColor="#fff" />
          <stop offset=".64" stopColor="#FAF6F0" />
          <stop offset="1" stopColor="#d8c4a1" />
        </linearGradient>
        <linearGradient id="tux">
          <stop stopColor="#1A1612" />
          <stop offset=".6" stopColor="#493c2c" />
          <stop offset="1" stopColor="#211b15" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#8F6718" />
          <stop offset=".28" stopColor="#F7D774" />
          <stop offset=".5" stopColor="#B88A2D" />
          <stop offset=".74" stopColor="#FFF1B8" />
          <stop offset="1" stopColor="#9A701F" />
        </linearGradient>
        <linearGradient id="plaster" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#CDBB98" />
          <stop offset=".5" stopColor="#F6ECD8" />
          <stop offset="1" stopColor="#D8C6A3" />
        </linearGradient>
        <path id="glint" d="M0-9Q1-1 6 0Q1 1 0 9Q-1 1-6 0Q-1-1 0-9" fill="#F7D774" />
        <path id="rose" d="M-5 4Q-6-6 6-5Q5 5-5 4" fill="#E5B842" />
        <path id="petalFall" d="M0-7Q8-3 5 5Q0 9-5 5Q-8-3 0-7" />
        <path id="leaf" d="M0 0Q-31-18-15-52Q6-33 0 0" fill="#B88A2D" stroke="#352E28" strokeWidth=".6" />
        <ellipse id="petal" cy="-14" rx="6.2" ry="14" fill="#FAF6F0" stroke="#B88A2D" strokeWidth=".65" />
        <g id="bloom">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
            <use key={turn} href="#petal" transform={`rotate(${turn})`} />
          ))}
          <circle r="8" fill="#E5B842" stroke="#B88A2D" strokeDasharray="1 2" strokeWidth="2" />
        </g>
        <g id="flame">
          <path d="M0-20Q9-7 5 0Q0 5-5 0Q-9-7 0-20" fill="#E5B842" />
          <path d="M0-12Q4-4 2 0Q0 2-2 0Q-4-4 0-12" fill="#FFF6D6" />
        </g>
      </defs>
    </svg>
  );
}
