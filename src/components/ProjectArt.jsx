/**
 * Crisp dark-obsidian vector showcase artworks for projects without raster images.
 * Matches the existing crimson / fiery-orange / muted-violet portfolio aesthetic.
 */

function ProjectBackdrop({ id }) {
  return (
    <>
      <defs>
        <pattern id={`pgrid-${id}`} width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="0.85" fill="rgba(255,255,255,0.07)" />
        </pattern>
        <linearGradient id={`pgrad-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff6a2b" />
          <stop offset="55%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <radialGradient id={`pglow1-${id}`} cx="20%" cy="28%" r="55%">
          <stop offset="0%" stopColor="rgba(255,87,34,0.22)" />
          <stop offset="100%" stopColor="rgba(255,87,34,0)" />
        </radialGradient>
        <radialGradient id={`pglow2-${id}`} cx="80%" cy="74%" r="54%">
          <stop offset="0%" stopColor="rgba(139,92,246,0.22)" />
          <stop offset="100%" stopColor="rgba(139,92,246,0)" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill="#0d0608" />
      <rect width="640" height="400" fill={`url(#pglow1-${id})`} />
      <rect width="640" height="400" fill={`url(#pglow2-${id})`} />
      <rect width="640" height="400" fill={`url(#pgrid-${id})`} />
    </>
  )
}

export function TaskSchedulerArt() {
  const lanes = [
    { y: 120, blocks: [{ x: 112, w: 118, c: '#ff6a2b', label: 'P1 · HIGH' }, { x: 256, w: 116, c: '#8b5cf6', label: 'REWARD +1.0' }] },
    { y: 176, blocks: [{ x: 162, w: 146, c: '#e11d48', label: 'CRITICAL TASK' }, { x: 334, w: 112, c: '#ff8a4c', label: 'STEP()' }] },
    { y: 232, blocks: [{ x: 112, w: 86, c: '#8b5cf6', label: 'RESET()' }, { x: 224, w: 162, c: '#ff5722', label: 'DEADLINE WINDOW' }] },
    { y: 288, blocks: [{ x: 204, w: 116, c: '#c084fc', label: 'DOCKER :7860' }, { x: 344, w: 120, c: '#e11d48', label: 'FASTAPI ENV' }] },
  ]

  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <ProjectBackdrop id="sched" />

      {/* Glass frame panel */}
      <rect x="64" y="62" width="512" height="278" rx="22" fill="rgba(22,10,14,0.82)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.4" />
      <line x1="64" y1="100" x2="576" y2="100" stroke="rgba(255,255,255,0.08)" />
      <circle cx="92" cy="81" r="4" fill="#ff5722" />
      <circle cx="108" cy="81" r="4" fill="rgba(255,255,255,0.22)" />
      <circle cx="124" cy="81" r="4" fill="rgba(255,255,255,0.14)" />
      <text x="150" y="85" fill="rgba(255,255,255,0.62)" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.6">
        OPENENV · TASK SCHEDULER
      </text>
      <rect x="466" y="70" width="88" height="22" rx="11" fill="rgba(255,87,34,0.18)" stroke="rgba(255,106,43,0.45)" />
      <text x="510" y="85" textAnchor="middle" fill="#ff8a4c" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
        HARD TIER
      </text>

      {/* Time cursor vertical scanline */}
      <line x1="316" y1="100" x2="316" y2="340" stroke="rgba(255,106,43,0.55)" strokeWidth="1.5" strokeDasharray="5 5">
        <animate attributeName="x1" values="180;440;180" dur="9s" repeatCount="indefinite" />
        <animate attributeName="x2" values="180;440;180" dur="9s" repeatCount="indefinite" />
      </line>

      {/* Scheduling lanes */}
      {lanes.map((lane, idx) => (
        <g key={lane.y}>
          <text x="86" y={lane.y + 21} fill="rgba(255,255,255,0.38)" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            0{idx + 1}
          </text>
          <line x1="112" y1={lane.y + 18} x2="544" y2={lane.y + 18} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          {lane.blocks.map((b) => (
            <g key={b.label}>
              <rect
                x={b.x}
                y={lane.y}
                width={b.w}
                height="34"
                rx="10"
                fill="rgba(28,14,18,0.92)"
                stroke={b.c}
                strokeOpacity="0.65"
                strokeWidth="1.4"
              />
              <circle cx={b.x + 14} cy={lane.y + 17} r="3.4" fill={b.c} />
              <text
                x={b.x + 25}
                y={lane.y + 21}
                fill="rgba(255,255,255,0.88)"
                fontSize="9.5"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="700"
                letterSpacing="0.5"
              >
                {b.label}
              </text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

export function VoiceDetectionArt() {
  const barHeights = [
    18, 28, 44, 34, 62, 86, 54, 112, 74, 134, 96, 152, 118, 138, 84, 116,
    144, 92, 128, 70, 98, 56, 76, 46, 62, 34, 48, 26, 32, 18,
  ]

  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <ProjectBackdrop id="voice" />

      {/* Center baseline glow */}
      <ellipse cx="320" cy="200" rx="220" ry="70" fill="rgba(225,29,72,0.12)" />

      {/* Smooth layered waveform curves */}
      <path
        d="M52 200 C130 130, 195 270, 275 182 C345 104, 405 292, 485 190 C525 140, 558 190, 588 200"
        fill="none"
        stroke={`url(#pgrad-voice)`}
        strokeWidth="2.2"
        opacity="0.55"
      />
      <path
        d="M52 200 C128 258, 200 138, 278 214 C348 282, 412 118, 492 212 C532 252, 560 208, 588 200"
        fill="none"
        stroke="rgba(167,139,250,0.45)"
        strokeWidth="1.6"
      />

      {/* Sculptural MFCC / Frequency Spectrum Bars */}
      <g>
        {barHeights.map((h, i) => {
          const x = 96 + i * 15.2
          const color = i < 10 ? '#a78bfa' : i < 20 ? '#ff5722' : '#e11d48'
          return (
            <rect
              key={i}
              x={x}
              y={200 - h / 2}
              width="7.5"
              height={h}
              rx="3.75"
              fill={color}
              fillOpacity={0.38 + (h / 160) * 0.55}
            >
              <animate
                attributeName="height"
                values={`${h};${Math.max(14, Math.round(h * 0.62))};${h}`}
                dur={`${2.1 + (i % 6) * 0.32}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="y"
                values={`${200 - h / 2};${200 - Math.max(14, Math.round(h * 0.62)) / 2};${200 - h / 2}`}
                dur={`${2.1 + (i % 6) * 0.32}s`}
                repeatCount="indefinite"
              />
            </rect>
          )
        })}
      </g>

      {/* Subtle glass telemetry pills */}
      <rect x="64" y="54" width="154" height="32" rx="16" fill="rgba(20,9,13,0.82)" stroke="rgba(255,255,255,0.14)" />
      <circle cx="84" cy="70" r="4" fill="#ff6a2b" />
      <text x="98" y="74" fill="rgba(255,255,255,0.84)" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="0.8">
        MFCC · LIBROSA
      </text>

      <rect x="424" y="314" width="152" height="32" rx="16" fill="rgba(20,9,13,0.82)" stroke="rgba(167,139,250,0.35)" />
      <circle cx="444" cy="330" r="4" fill="#a78bfa" />
      <text x="458" y="334" fill="rgba(255,255,255,0.84)" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="0.8">
        LSTM · KERAS
      </text>
    </svg>
  )
}

export function HealthcareDashboardArt() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <ProjectBackdrop id="health" />

      {/* Glass dashboard panel */}
      <rect x="64" y="58" width="512" height="284" rx="22" fill="rgba(22,10,14,0.82)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.4" />
      <line x1="64" y1="96" x2="576" y2="96" stroke="rgba(255,255,255,0.08)" />
      <circle cx="92" cy="77" r="4" fill="#ff5722" />
      <circle cx="108" cy="77" r="4" fill="rgba(255,255,255,0.22)" />
      <circle cx="124" cy="77" r="4" fill="rgba(255,255,255,0.14)" />
      <text x="150" y="81" fill="rgba(255,255,255,0.62)" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.6">
        TECH.CARE · PATIENT VITALS
      </text>
      <rect x="466" y="66" width="88" height="22" rx="11" fill="rgba(139,92,246,0.18)" stroke="rgba(167,139,250,0.45)" />
      <text x="510" y="81" textAnchor="middle" fill="#c4b5fd" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
        LIVE API
      </text>

      {/* Chart gridlines */}
      {[136, 174, 212, 250].map((y) => (
        <line key={y} x1="96" y1={y} x2="544" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
      ))}

      {/* Systolic blood pressure curve */}
      <path
        d="M96 178 C156 196, 198 134, 260 144 C322 154, 356 124, 418 148 C472 168, 502 128, 544 136"
        fill="none"
        stroke="#ff6a2b"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Diastolic blood pressure curve */}
      <path
        d="M96 226 C156 238, 198 196, 260 212 C322 228, 356 194, 418 214 C472 230, 502 198, 544 206"
        fill="none"
        stroke="#a78bfa"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Data nodes */}
      {[
        [96, 178, '#ff6a2b'], [260, 144, '#ff6a2b'], [418, 148, '#ff6a2b'], [544, 136, '#ff6a2b'],
        [96, 226, '#a78bfa'], [260, 212, '#a78bfa'], [418, 214, '#a78bfa'], [544, 206, '#a78bfa'],
      ].map(([cx, cy, fill]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="6.5" fill="rgba(22,10,14,0.95)" stroke={fill} strokeWidth="2.5" />
        </g>
      ))}

      {/* Vital summary cards */}
      {[
        { x: 96, label: 'HEART RATE', value: '78 bpm', color: '#ff6a2b' },
        { x: 248, label: 'RESPIRATORY', value: '20 bpm', color: '#e11d48' },
        { x: 400, label: 'TEMPERATURE', value: '98.6 °F', color: '#a78bfa' },
      ].map((c) => (
        <g key={c.label}>
          <rect x={c.x} y="274" width="144" height="50" rx="12" fill="rgba(28,14,18,0.92)" stroke={c.color} strokeOpacity="0.45" strokeWidth="1.2" />
          <text x={c.x + 14} y="294" fill="rgba(255,255,255,0.5)" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="0.8">
            {c.label}
          </text>
          <text x={c.x + 14} y="313" fill="rgba(255,255,255,0.92)" fontSize="14" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            {c.value}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function CrmHcpArt() {
  const nodes = [
    { x: 108, y: 158, w: 126, label: 'HCP RECORD', c: '#a78bfa' },
    { x: 257, y: 158, w: 126, label: 'LANGGRAPH AI', c: '#ff6a2b' },
    { x: 406, y: 158, w: 126, label: 'EMAIL DRAFT', c: '#e11d48' },
  ]

  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
      <ProjectBackdrop id="crm" />

      {/* Main glass CRM frame */}
      <rect x="64" y="58" width="512" height="284" rx="22" fill="rgba(22,10,14,0.82)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.4" />
      <line x1="64" y1="96" x2="576" y2="96" stroke="rgba(255,255,255,0.08)" />
      <circle cx="92" cy="77" r="4" fill="#ff5722" />
      <circle cx="108" cy="77" r="4" fill="rgba(255,255,255,0.22)" />
      <circle cx="124" cy="77" r="4" fill="rgba(255,255,255,0.14)" />
      <text x="150" y="81" fill="rgba(255,255,255,0.62)" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.6">
        AI CRM · HCP WORKSPACE
      </text>
      <rect x="456" y="66" width="98" height="22" rx="11" fill="rgba(255,87,34,0.18)" stroke="rgba(255,106,43,0.45)" />
      <text x="505" y="81" textAnchor="middle" fill="#ff8a4c" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
        FASTAPI
      </text>

      {/* Connector lines */}
      <line x1="234" y1="184" x2="257" y2="184" stroke="rgba(255,106,43,0.7)" strokeWidth="2" />
      <line x1="383" y1="184" x2="406" y2="184" stroke="rgba(225,29,72,0.7)" strokeWidth="2" />

      {/* Agent pipeline nodes */}
      {nodes.map((n) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y} width={n.w} height="52" rx="14" fill="rgba(28,14,18,0.92)" stroke={n.c} strokeOpacity="0.65" strokeWidth="1.4" />
          <circle cx={n.x + 18} cy={n.y + 26} r="4" fill={n.c} />
          <text x={n.x + 30} y={n.y + 30} fill="rgba(255,255,255,0.9)" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="0.5">
            {n.label}
          </text>
        </g>
      ))}

      {/* Summary & insights bar */}
      <rect x="108" y="242" width="424" height="68" rx="14" fill="rgba(28,14,18,0.88)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" />
      <text x="128" y="266" fill="#ff8a4c" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" letterSpacing="1.1">
        MEETING NOTES SUMMARY · SQLITE
      </text>
      <rect x="128" y="279" width="260" height="7" rx="3.5" fill="rgba(255,255,255,0.22)" />
      <rect x="128" y="294" width="180" height="7" rx="3.5" fill="rgba(255,255,255,0.12)" />
      <rect x="434" y="268" width="78" height="24" rx="12" fill="rgba(139,92,246,0.2)" stroke="rgba(167,139,250,0.45)" />
      <text x="473" y="284" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
        LOGGED
      </text>
    </svg>
  )
}
