function Pillar({ x }: { x: number }) {
  return (
    <g
      transform={"translate(" + x + " 0)"}
      fill="url(#stone)"
      stroke="#724024"
      strokeWidth="1.4"
    >
      <path d="M-26 585L-21 209H21L26 585Z" />
      {[-14, -7, 0, 7, 14].map((n) => (
        <path key={n} d={"M" + n + " 252v285"} opacity=".45" />
      ))}
      {[205, 535].map((y) => (
        <g key={y} transform={"translate(0 " + y + ")"}>
          <path d="M-41 0H41V9L29 16V29L22 39H-22L-29 29V16L-41 9Z" />
          <path d="M-42 0H42V6H-42ZM-34 15H34V21H-34ZM-29 34H29V39H-29Z" />
        </g>
      ))}
      <path d="M-32 573H32V597H42V610H-42V597H-32Z" />
    </g>
  );
}
function Portal() {
  const arch =
    "M88 609V222 Q88 191 113 189 Q108 149 149 145 Q158 105 201 106 Q236 93 260 57 Q284 93 319 106 Q362 105 371 145 Q412 149 407 189 Q432 191 432 222 V609";
  return (
    <svg className="portal" viewBox="0 0 520 630">
      <defs>
        <linearGradient id="stone">
          <stop stopColor="#754324" />
          <stop offset=".2" stopColor="#d29960" />
          <stop offset=".4" stopColor="#ffe3ae" />
          <stop offset=".75" stopColor="#c8945c" />
          <stop offset="1" stopColor="#714123" />
        </linearGradient>
        <pattern
          id="tiles"
          width="50"
          height="50"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 25L25 0 50 25 25 50ZM8 8H42V42H8Z"
            stroke="#865229"
            strokeWidth="1.3"
            fill="none"
          />
        </pattern>
      </defs>
      <path d={arch + " H500V13H20V609Z"} fill="#e2b37d" />
      <path d={arch + " H500V13H20V609Z"} fill="url(#tiles)" opacity=".6" />
      {[34, 29, 20, 15, 6].map((w, i) => (
        <path
          key={w}
          d={arch}
          fill="none"
          stroke={
            ["#64331d", "url(#stone)", "#884727", "#f5cb90", "#8a5128"][i]
          }
          strokeWidth={w}
        />
      ))}
      <Pillar x={55} />
      <Pillar x={465} />
      <path
        d="M0 2H520V14H507V24H13V14H0ZM0 607H520V617H0ZM0 618H520V629H0Z"
        fill="url(#stone)"
        stroke="#743b1f"
        strokeWidth="2"
      />
    </svg>
  );
}
export function Entrance() {
  return (
    <div className="passage" aria-hidden="true">
      <div className="facade">
        <div className="gateway">
          <div className="hall">
            <div className="alcove" />
            <div className="door left-door" />
            <div className="door right-door" />
          </div>
          <Portal />
        </div>
      </div>
    </div>
  );
}
export function Arcade() {
  return (
    <div className="arcade" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}
