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
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#8F6718" />
          <stop offset=".28" stopColor="#F7D774" />
          <stop offset=".5" stopColor="#B88A2D" />
          <stop offset=".74" stopColor="#FFF1B8" />
          <stop offset="1" stopColor="#9A701F" />
        </linearGradient>
        <path id="glint" d="M0-9Q1-1 6 0Q1 1 0 9Q-1 1-6 0Q-1-1 0-9" fill="#F7D774" />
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
        {/* A round diamond in a gold rim, for the countdown rings */}
        <g id="gem">
          <circle r="9" fill="url(#gold)" stroke="#6b4b10" strokeWidth=".9" />
          <path fill="#dfe8f4" d="M0 -7.4L2.8 -6.8L5.2 -5.2L6.8 -2.8L7.4 0L6.8 2.8L5.2 5.2L2.8 6.8L0 7.4L-2.8 6.8L-5.2 5.2L-6.8 2.8L-7.4 0L-6.8 -2.8L-5.2 -5.2L-2.8 -6.8Z" />
          <path fill="#fff" d="M-1.5 -3.6L-4 -4L-2.8 -6.8L0 -5.7ZM1.5 -3.6L0 -5.7L2.8 -6.8L4 -4ZM1.5 3.6L4 4L2.8 6.8L0 5.7ZM-1.5 3.6L0 5.7L-2.8 6.8L-4 4ZM7.4 0L6.8 2.8L5.7 0ZM-7.4 0L-6.8 -2.8L-5.7 0ZM0 7.4L2.8 6.8L0 5.7Z" />
          <path fill="#a9bbd3" d="M3.6 1.5L5.7 0L6.8 2.8L4 4ZM-3.6 1.5L-4 4L-6.8 2.8L-5.7 0ZM5.2 5.2L2.8 6.8L4 4ZM0 7.4L-2.8 6.8L0 5.7ZM5.2 -5.2L2.8 -6.8L4 -4ZM-5.2 -5.2L-6.8 -2.8L-4 -4Z" />
          <path fill="#fbfdff" stroke="#b9c8db" strokeWidth=".35" d="M1.5 -3.6L3.6 -1.5L3.6 1.5L1.5 3.6L-1.5 3.6L-3.6 1.5L-3.6 -1.5L-1.5 -3.6Z" />
          <path fill="#c9d7e8" d="M3.6 1.5L1.5 3.6L-1.5 3.6L0 .4Z" />
          <g fill="#f7d774" stroke="#6b4b10" strokeWidth=".45">
            <circle cx="5.4" cy="-5.4" r="1.2" />
            <circle cx="5.4" cy="5.4" r="1.2" />
            <circle cx="-5.4" cy="5.4" r="1.2" />
            <circle cx="-5.4" cy="-5.4" r="1.2" />
          </g>
        </g>
      </defs>
    </svg>
  );
}
