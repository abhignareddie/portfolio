/**
 * Bespoke dark-obsidian vector technical illustrations for the 3 "Behind the Code"
 * professional identity cards. Crisp at any DPI, matching the crimson/ember/violet palette.
 */

function GridBackdrop({ id }) {
  return (
    <>
      <defs>
        <pattern id={`grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.08)" />
        </pattern>
        <linearGradient id={`line-warm-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff6a2b" />
          <stop offset="55%" stopColor="#b5172a" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <radialGradient id={`glow-left-${id}`} cx="22%" cy="30%" r="55%">
          <stop offset="0%" stopColor="rgba(255,87,34,0.22)" />
          <stop offset="100%" stopColor="rgba(255,87,34,0)" />
        </radialGradient>
        <radialGradient id={`glow-right-${id}`} cx="82%" cy="72%" r="52%">
          <stop offset="0%" stopColor="rgba(124,58,237,0.22)" />
          <stop offset="100%" stopColor="rgba(124,58,237,0)" />
        </radialGradient>
      </defs>
      <rect width="400" height="225" fill="#0b0507" />
      <rect width="400" height="225" fill={`url(#glow-left-${id})`} />
      <rect width="400" height="225" fill={`url(#glow-right-${id})`} />
      <rect width="400" height="225" fill={`url(#grid-${id})`} />
    </>
  )
}

export function CloudArt() {
  return (
    <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
      <GridBackdrop id="cloud" />

      {/* Subtle architectural rings */}
      <circle cx="200" cy="112" r="88" fill="none" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 6" />
      <circle cx="200" cy="112" r="62" fill="none" stroke="rgba(255,87,34,0.16)" />

      {/* Interconnected serverless flow paths */}
      <g fill="none" strokeWidth="1.5" strokeLinecap="round">
        <path d="M108 66 C142 66, 152 104, 174 112" stroke="url(#line-warm-cloud)" opacity="0.85" />
        <path d="M108 162 C144 162, 150 120, 174 112" stroke="url(#line-warm-cloud)" opacity="0.65" />
        <path d="M226 112 C252 104, 260 66, 294 66" stroke="url(#line-warm-cloud)" opacity="0.85" />
        <path d="M226 112 C252 120, 260 162, 294 162" stroke="url(#line-warm-cloud)" opacity="0.7" />
        <path d="M108 66 C155 48, 245 48, 294 66" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
      </g>

      {/* Animated pulse dots flowing along serverless pathways */}
      <circle r="2.8" fill="#ff6a2b">
        <animateMotion dur="3.4s" repeatCount="indefinite" path="M108 66 C142 66, 152 104, 174 112" />
      </circle>
      <circle r="2.4" fill="#a78bfa">
        <animateMotion dur="3.8s" repeatCount="indefinite" path="M226 112 C252 120, 260 162, 294 162" />
      </circle>

      {/* Central Cloud Hub */}
      <rect x="166" y="88" width="68" height="48" rx="14" fill="#170b0e" stroke="rgba(255,106,43,0.55)" strokeWidth="1.3" />
      <path
        d="M188 119 h25 a7.5 7.5 0 0 0 1 -14.9 a10.5 10.5 0 0 0 -20.2 -2 a8.5 8.5 0 0 0 -5.8 16.9 z"
        fill="rgba(255,87,34,0.16)"
        stroke="#ff6a2b"
        strokeWidth="1.4"
      />
      <text x="200" y="152" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.6">
        AWS CLOUD
      </text>

      {/* Peripheral Infrastructure Nodes */}
      {[
        { x: 56, y: 48, tag: 'λ', label: 'LAMBDA', color: '#ff6a2b' },
        { x: 56, y: 144, tag: 'API', label: 'GATEWAY', color: '#e11d48' },
        { x: 294, y: 48, tag: 'S3', label: 'STORAGE', color: '#a78bfa' },
        { x: 294, y: 144, tag: 'AI', label: 'BEDROCK', color: '#ff6a2b' },
      ].map((n) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y={n.y}
            width="52"
            height="36"
            rx="10"
            fill="#14090c"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.1"
          />
          <text
            x={n.x + 26}
            y={n.y + 18}
            textAnchor="middle"
            fill={n.color}
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
          >
            {n.tag}
          </text>
          <text
            x={n.x + 26}
            y={n.y + 29}
            textAnchor="middle"
            fill="rgba(255,255,255,0.48)"
            fontSize="6.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
            letterSpacing="0.8"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function FullStackArt() {
  return (
    <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
      <GridBackdrop id="fullstack" />

      {/* Vertical connector pipes: Frontend -> API -> Database */}
      <g fill="none" stroke="url(#line-warm-fullstack)" strokeWidth="1.5" opacity="0.85">
        <path d="M126 108 L152 108" />
        <path d="M248 108 L274 108" />
      </g>
      <circle r="2.6" fill="#ff6a2b">
        <animateMotion dur="2.6s" repeatCount="indefinite" path="M126 108 L274 108" />
      </circle>
      <circle r="2.2" fill="#a78bfa">
        <animateMotion dur="3.1s" repeatCount="indefinite" path="M274 118 L126 118" />
      </circle>
      <line x1="126" y1="118" x2="152" y2="118" stroke="rgba(167,139,250,0.45)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="248" y1="118" x2="274" y2="118" stroke="rgba(167,139,250,0.45)" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* Left: Frontend UI Panel */}
      <g transform="translate(28, 60)">
        <rect width="98" height="106" rx="12" fill="#150a0d" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
        <line x1="0" y1="22" x2="98" y2="22" stroke="rgba(255,255,255,0.08)" />
        <circle cx="12" cy="11" r="2.5" fill="#ff6a2b" />
        <circle cx="21" cy="11" r="2.5" fill="rgba(255,255,255,0.28)" />
        <circle cx="30" cy="11" r="2.5" fill="rgba(255,255,255,0.18)" />
        <rect x="12" y="34" width="46" height="7" rx="3.5" fill="rgba(255,255,255,0.75)" />
        <rect x="12" y="47" width="70" height="4.5" rx="2.2" fill="rgba(255,255,255,0.22)" />
        <rect x="12" y="57" width="54" height="4.5" rx="2.2" fill="rgba(255,255,255,0.15)" />
        <rect x="12" y="72" width="34" height="20" rx="6" fill="rgba(255,87,34,0.18)" stroke="rgba(255,87,34,0.5)" strokeWidth="0.9" />
        <rect x="52" y="72" width="34" height="20" rx="6" fill="rgba(124,58,237,0.16)" stroke="rgba(167,139,250,0.4)" strokeWidth="0.9" />
      </g>
      <text x="77" y="184" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.4">
        REACT UI
      </text>

      {/* Center: Backend / Spring Boot API Core */}
      <g transform="translate(152, 54)">
        <rect width="96" height="118" rx="14" fill="#180c10" stroke="rgba(255,106,43,0.52)" strokeWidth="1.3" />
        <text x="48" y="23" textAnchor="middle" fill="#ff6a2b" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" letterSpacing="1.2">
          REST API
        </text>
        <line x1="14" y1="33" x2="82" y2="33" stroke="rgba(255,255,255,0.08)" />
        {[
          { y: 45, method: 'GET', color: '#a78bfa', w: 38 },
          { y: 67, method: 'POST', color: '#ff6a2b', w: 32 },
          { y: 89, method: 'AUTH', color: '#e11d48', w: 36 },
        ].map((row) => (
          <g key={row.method} transform={`translate(12, ${row.y})`}>
            <rect width="72" height="16" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
            <text x="8" y="11" fill={row.color} fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800">
              {row.method}
            </text>
            <rect x="34" y="6.5" width={row.w * 0.8} height="3" rx="1.5" fill="rgba(255,255,255,0.32)" />
          </g>
        ))}
      </g>
      <text x="200" y="188" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.4">
        SPRING BOOT
      </text>

      {/* Right: Database Cylinder Stack */}
      <g transform="translate(274, 62)">
        <rect width="98" height="102" rx="12" fill="#150a0d" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
        {[40, 56, 72].map((cy, idx) => (
          <g key={cy}>
            <ellipse
              cx="49"
              cy={cy}
              rx="28"
              ry="9"
              fill={idx === 0 ? 'rgba(124,58,237,0.28)' : 'rgba(255,255,255,0.04)'}
              stroke={idx === 0 ? '#a78bfa' : 'rgba(255,255,255,0.22)'}
              strokeWidth="1.2"
            />
          </g>
        ))}
        <path d="M21 40 v32" stroke="rgba(167,139,250,0.45)" strokeWidth="1.1" />
        <path d="M77 40 v32" stroke="rgba(167,139,250,0.45)" strokeWidth="1.1" />
        <ellipse cx="49" cy="40" rx="28" ry="9" fill="#1c1124" stroke="#a78bfa" strokeWidth="1.25" />
      </g>
      <text x="323" y="184" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.4">
        SQL &amp; DATA
      </text>
    </svg>
  )
}

export function AiArt() {
  const layers = [
    { x: 76, ys: [62, 112, 162], color: '#a78bfa' },
    { x: 158, ys: [46, 90, 134, 178], color: '#e11d48' },
    { x: 242, ys: [46, 90, 134, 178], color: '#ff6a2b' },
    { x: 324, ys: [84, 140], color: '#ff8a4c' },
  ]

  const edges = []
  for (let l = 0; l < layers.length - 1; l++) {
    for (const y1 of layers[l].ys) {
      for (const y2 of layers[l + 1].ys) {
        edges.push({ x1: layers[l].x, y1, x2: layers[l + 1].x, y2, l })
      }
    }
  }

  return (
    <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
      <GridBackdrop id="ai" />

      {/* Neural network connections */}
      <g fill="none">
        {edges.map((e, i) => (
          <path
            key={i}
            d={`M${e.x1} ${e.y1} C${(e.x1 + e.x2) / 2} ${e.y1}, ${(e.x1 + e.x2) / 2} ${e.y2}, ${e.x2} ${e.y2}`}
            stroke={i % 3 === 0 ? 'rgba(255,106,43,0.42)' : i % 3 === 1 ? 'rgba(181,23,42,0.34)' : 'rgba(167,139,250,0.3)'}
            strokeWidth={i % 5 === 0 ? '1.35' : '0.85'}
          />
        ))}
      </g>

      {/* Flowing intelligence signals */}
      <circle r="2.8" fill="#ff6a2b">
        <animateMotion dur="3.1s" repeatCount="indefinite" path="M76 62 C117 62, 117 90, 158 90 C200 90, 200 134, 242 134 C283 134, 283 84, 324 84" />
      </circle>
      <circle r="2.4" fill="#a78bfa">
        <animateMotion dur="3.8s" repeatCount="indefinite" path="M76 162 C117 162, 117 134, 158 134 C200 134, 200 90, 242 90 C283 90, 283 140, 324 140" />
      </circle>

      {/* Layered neural nodes */}
      {layers.map((layer) =>
        layer.ys.map((y) => (
          <g key={`${layer.x}-${y}`}>
            <circle cx={layer.x} cy={y} r="11" fill="rgba(20,9,13,0.88)" stroke={layer.color} strokeOpacity="0.6" strokeWidth="1.2" />
            <circle cx={layer.x} cy={y} r="4.2" fill={layer.color} />
          </g>
        ))
      )}

      {/* Subtle architectural labels */}
      <text x="76" y="204" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.2">
        INPUT
      </text>
      <text x="200" y="204" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.2">
        RAG · LANGGRAPH
      </text>
      <text x="324" y="204" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.2">
        GEMINI
      </text>
    </svg>
  )
}
