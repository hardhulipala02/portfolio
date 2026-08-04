import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

// px/py are viewport % — road center is at py=69 for a straight horizontal road
const STOPS = [
  { id: 'about',    name: 'About Me',  to: '/about',    color: '#b85c28', px: 29, py: 69 },
  { id: 'resume',   name: 'Resume',    to: null,        color: '#c4956a', px: 46, py: 69, pdf: '/resume.pdf' },
  { id: 'projects', name: 'Projects',  to: '/projects', color: '#2e5e40', px: 63, py: 69 },
  { id: 'misc',     name: 'Creative',  to: '/misc',     color: '#6b3f1c', px: 80, py: 69 },
]

const HOME = { x: 11, y: 65 }

export default function Home() {
  const navigate  = useNavigate()
  const [van, setVan]       = useState(HOME)
  const [driving, setDriving] = useState(false)
  const [active, setActive]   = useState(null)
  const [vanSnap, setVanSnap] = useState(false)
  const timer = useRef(null)

  function go(stop) {
    if (driving) return
    clearTimeout(timer.current)
    setActive(stop.id)
    setDriving(true)
    setVan({ x: stop.px, y: HOME.y })
    timer.current = setTimeout(() => {
      if (stop.pdf) {
        window.open(stop.pdf, '_blank')
        setDriving(false)
        setActive(null)
        setVanSnap(true)
        setVan(HOME)
        setTimeout(() => setVanSnap(false), 50)
      } else {
        navigate(stop.to)
      }
    }, 1150)
  }

  return (
    <div className="home">

      {/* ── Scene SVG ── */}
      <svg className="scene" viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"  stopColor="#8bbdd6" />
            <stop offset="70%" stopColor="#c4dff0" />
            <stop offset="100%" stopColor="#d8edf8" />
          </linearGradient>
          <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6aaa72" />
            <stop offset="100%" stopColor="#4a8858" />
          </linearGradient>
          <linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#558a62" />
            <stop offset="100%" stopColor="#3a6e48" />
          </linearGradient>
          <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5e9e65" />
            <stop offset="100%" stopColor="#3d7848" />
          </linearGradient>
          <filter id="haze"><feGaussianBlur stdDeviation="4"/></filter>
        </defs>

        {/* Sky */}
        <rect width="1440" height="820" fill="url(#sky)" />

        {/* Sun */}
        <circle cx="1340" cy="160" r="55" fill="#ffe5a0" opacity="0.5" />
        <circle cx="1340" cy="160" r="40" fill="#ffd44a" opacity="0.78" />

        {/* Clouds — small, soft, translucent */}
        {/* Cloud 1 — center */}
        <g opacity="0.55">
          <rect x="848" y="156" width="142" height="24" rx="12" fill="rgba(230,242,255,0.88)"/>
          <circle cx="876" cy="147" r="20" fill="rgba(230,242,255,0.88)"/>
          <circle cx="918" cy="134" r="30" fill="rgba(230,242,255,0.88)"/>
          <circle cx="958" cy="142" r="22" fill="rgba(230,242,255,0.88)"/>
          <circle cx="986" cy="152" r="14" fill="rgba(230,242,255,0.88)"/>
          <circle cx="850" cy="160" r="12" fill="rgba(230,242,255,0.88)"/>
        </g>
        {/* Cloud 2 — diagonally above-right of cloud 1 */}
        <g opacity="0.48">
          <rect x="1090" y="108" width="128" height="22" rx="11" fill="rgba(230,242,255,0.88)"/>
          <circle cx="1114" cy="100" r="18" fill="rgba(230,242,255,0.88)"/>
          <circle cx="1150" cy="88" r="27" fill="rgba(230,242,255,0.88)"/>
          <circle cx="1186" cy="96" r="20" fill="rgba(230,242,255,0.88)"/>
          <circle cx="1212" cy="106" r="12" fill="rgba(230,242,255,0.88)"/>
          <circle cx="1092" cy="112" r="11" fill="rgba(230,242,255,0.88)"/>
        </g>
        {/* Cloud 3 — left, moved up */}
        <g opacity="0.42">
          <rect x="310" y="140" width="118" height="20" rx="10" fill="rgba(230,242,255,0.88)"/>
          <circle cx="332" cy="132" r="16" fill="rgba(230,242,255,0.88)"/>
          <circle cx="366" cy="122" r="25" fill="rgba(230,242,255,0.88)"/>
          <circle cx="400" cy="129" r="18" fill="rgba(230,242,255,0.88)"/>
          <circle cx="424" cy="139" r="12" fill="rgba(230,242,255,0.88)"/>
          <circle cx="312" cy="144" r="10" fill="rgba(230,242,255,0.88)"/>
        </g>

        {/* Far hills – hazy */}
        <g filter="url(#haze)" opacity="0.45">
          <path d="M 0,460 Q 240,360 480,385 Q 720,410 960,375 Q 1200,342 1440,370 L 1440,820 L 0,820 Z" fill="#8abf8a"/>
        </g>

        {/* Mid hills */}
        <path d="M 0,530 Q 180,440 360,462 Q 540,484 720,450 Q 900,418 1080,440 Q 1260,462 1440,438 L 1440,820 L 0,820 Z" fill="url(#hill1)"/>

        {/* Near ground (below road) */}
        <path d="M 0,660 Q 180,640 360,650 Q 540,660 720,645 Q 900,630 1080,648 Q 1260,666 1440,652 L 1440,820 L 0,820 Z" fill="url(#ground)"/>

        {/* ── Straight horizontal road at y=566 center ── */}
        {/* Shadow */}
        <rect x="0" y="528" width="1440" height="96" fill="#3d4449"/>
        {/* Surface */}
        <rect x="0" y="532" width="1440" height="88" fill="#5c6670"/>
        {/* Subtle texture highlight */}
        <rect x="0" y="532" width="1440" height="2" fill="rgba(255,255,255,0.08)"/>
        <rect x="0" y="618" width="1440" height="2" fill="rgba(0,0,0,0.15)"/>
        {/* Edge lines */}
        <line x1="0" y1="534" x2="1440" y2="534" stroke="rgba(255,255,255,0.22)" strokeWidth="2"/>
        <line x1="0" y1="618" x2="1440" y2="618" stroke="rgba(255,255,255,0.22)" strokeWidth="2"/>
        {/* Center yellow dashes */}
        <line x1="0" y1="576" x2="1440" y2="576"
          stroke="#e8c030" strokeWidth="4"
          strokeDasharray="48,32" strokeLinecap="round"/>

        {/* Trees – rounded deciduous style */}
        {/* Left cluster */}
        <g>
          <rect x="62" y="476" width="14" height="56" rx="4" fill="#6b3a1f"/>
          <ellipse cx="69" cy="458" rx="34" ry="30" fill="#3d8c34"/>
          <circle cx="52" cy="468" r="20" fill="#3d8c34"/>
          <circle cx="86" cy="468" r="20" fill="#3d8c34"/>
          <circle cx="57" cy="448" r="18" fill="#52a848"/>
          <circle cx="80" cy="445" r="16" fill="#52a848"/>
          <circle cx="69" cy="438" r="14" fill="#60b855"/>
        </g>
        <g>
          <rect x="106" y="482" width="12" height="48" rx="4" fill="#6b3a1f"/>
          <ellipse cx="112" cy="466" rx="28" ry="26" fill="#3a8430"/>
          <circle cx="96"  cy="474" r="17" fill="#3a8430"/>
          <circle cx="128" cy="474" r="17" fill="#3a8430"/>
          <circle cx="100" cy="455" r="15" fill="#4e9e44"/>
          <circle cx="122" cy="453" r="14" fill="#4e9e44"/>
        </g>

        {/* Mid-left cluster */}
        <g>
          <rect x="330" y="470" width="14" height="62" rx="4" fill="#6b3a1f"/>
          <ellipse cx="337" cy="450" rx="36" ry="32" fill="#3d8c34"/>
          <circle cx="318" cy="462" r="22" fill="#3d8c34"/>
          <circle cx="356" cy="462" r="22" fill="#3d8c34"/>
          <circle cx="322" cy="440" r="19" fill="#52a848"/>
          <circle cx="350" cy="437" r="17" fill="#52a848"/>
          <circle cx="337" cy="430" r="15" fill="#60b855"/>
        </g>

        {/* Mid cluster — between About Me(29%) and Resume(46%), at ~38% */}
        <g>
          <rect x="534" y="466" width="14" height="66" rx="4" fill="#6b3a1f"/>
          <ellipse cx="541" cy="444" rx="38" ry="34" fill="#3d8c34"/>
          <circle cx="520" cy="458" r="24" fill="#3d8c34"/>
          <circle cx="562" cy="458" r="24" fill="#3d8c34"/>
          <circle cx="524" cy="436" r="20" fill="#52a848"/>
          <circle cx="556" cy="432" r="18" fill="#52a848"/>
          <circle cx="541" cy="422" r="16" fill="#60b855"/>
        </g>

        {/* Mid-right double cluster — between Resume(46%) and Projects(63%), at ~54-57% */}
        <g>
          <rect x="762" y="470" width="14" height="62" rx="4" fill="#6b3a1f"/>
          <ellipse cx="769" cy="450" rx="36" ry="32" fill="#3a8430"/>
          <circle cx="750" cy="462" r="22" fill="#3a8430"/>
          <circle cx="788" cy="462" r="22" fill="#3a8430"/>
          <circle cx="754" cy="440" r="19" fill="#4e9e44"/>
          <circle cx="782" cy="437" r="17" fill="#4e9e44"/>
          <circle cx="769" cy="430" r="15" fill="#5cb050"/>
        </g>
        <g>
          <rect x="808" y="476" width="12" height="56" rx="4" fill="#6b3a1f"/>
          <ellipse cx="814" cy="457" rx="30" ry="27" fill="#3d8c34"/>
          <circle cx="796" cy="468" r="18" fill="#3d8c34"/>
          <circle cx="832" cy="468" r="18" fill="#3d8c34"/>
          <circle cx="800" cy="448" r="15" fill="#52a848"/>
          <circle cx="826" cy="445" r="14" fill="#52a848"/>
          <circle cx="814" cy="437" r="12" fill="#60b855"/>
        </g>

        {/* Between Projects(63%) and Creative(80%) — single at ~71% */}
        <g>
          <rect x="1016" y="470" width="14" height="62" rx="4" fill="#6b3a1f"/>
          <ellipse cx="1023" cy="450" rx="36" ry="32" fill="#3a8430"/>
          <circle cx="1004" cy="462" r="22" fill="#3a8430"/>
          <circle cx="1042" cy="462" r="22" fill="#3a8430"/>
          <circle cx="1008" cy="440" r="19" fill="#4e9e44"/>
          <circle cx="1036" cy="437" r="17" fill="#4e9e44"/>
          <circle cx="1023" cy="428" r="15" fill="#5cb050"/>
        </g>

        {/* Right cluster — after Creative(80%), at ~92% */}
        <g>
          <rect x="1318" y="468" width="14" height="64" rx="4" fill="#6b3a1f"/>
          <ellipse cx="1325" cy="446" rx="37" ry="33" fill="#3d8c34"/>
          <circle cx="1304" cy="460" r="23" fill="#3d8c34"/>
          <circle cx="1346" cy="460" r="23" fill="#3d8c34"/>
          <circle cx="1308" cy="438" r="20" fill="#52a848"/>
          <circle cx="1340" cy="435" r="18" fill="#52a848"/>
          <circle cx="1325" cy="425" r="16" fill="#60b855"/>
        </g>

        {/* Foreground left — single tree */}
        <g>
          <rect x="218" y="632" width="14" height="52" rx="4" fill="#6b3a1f"/>
          <ellipse cx="225" cy="612" rx="34" ry="30" fill="#3d8c34"/>
          <circle cx="206" cy="622" r="21" fill="#3d8c34"/>
          <circle cx="244" cy="622" r="21" fill="#3d8c34"/>
          <circle cx="210" cy="602" r="18" fill="#52a848"/>
          <circle cx="238" cy="600" r="16" fill="#52a848"/>
        </g>
        {/* Foreground 2nd single — at ~58% */}
        <g>
          <rect x="830" y="630" width="14" height="50" rx="4" fill="#6b3a1f"/>
          <ellipse cx="837" cy="610" rx="34" ry="30" fill="#3d8c34"/>
          <circle cx="818" cy="620" r="21" fill="#3d8c34"/>
          <circle cx="856" cy="620" r="21" fill="#3d8c34"/>
          <circle cx="822" cy="600" r="18" fill="#52a848"/>
          <circle cx="850" cy="598" r="16" fill="#52a848"/>
        </g>
        {/* Foreground right — pair of 2 at ~83-87% */}
        <g>
          <rect x="1192" y="628" width="14" height="52" rx="4" fill="#6b3a1f"/>
          <ellipse cx="1199" cy="608" rx="34" ry="30" fill="#3a8430"/>
          <circle cx="1180" cy="618" r="21" fill="#3a8430"/>
          <circle cx="1218" cy="618" r="21" fill="#3a8430"/>
          <circle cx="1184" cy="598" r="18" fill="#4e9e44"/>
          <circle cx="1212" cy="596" r="16" fill="#4e9e44"/>
        </g>
        <g>
          <rect x="1236" y="634" width="12" height="46" rx="4" fill="#6b3a1f"/>
          <ellipse cx="1242" cy="616" rx="28" ry="25" fill="#3d8c34"/>
          <circle cx="1225" cy="625" r="17" fill="#3d8c34"/>
          <circle cx="1259" cy="625" r="17" fill="#3d8c34"/>
          <circle cx="1229" cy="607" r="14" fill="#52a848"/>
          <circle cx="1255" cy="605" r="13" fill="#52a848"/>
        </g>
      </svg>

      {/* ── Van ── */}
      <div className={`van-wrap${driving ? ' is-driving' : ''}${vanSnap ? ' van-snap' : ''}`}
        style={{ '--vx': `${van.x}%`, '--vy': `${van.y}%` }}>
        <div className="exhaust">
          <span className="puff p1"/><span className="puff p2"/><span className="puff p3"/>
          <span className="puff p4"/><span className="puff p5"/><span className="puff p6"/>
        </div>
        <svg viewBox="0 0 120 66" xmlns="http://www.w3.org/2000/svg">
          {/* Body — flat front, rounded on all corners equally */}
          <rect x="8" y="18" width="104" height="36" rx="6" fill="#f0e8d0"/>
          {/* Roof rack strip — centered vertically on body (y=18 to y=54, mid=36) */}
          <rect x="14" y="14" width="93" height="5" rx="2" fill="#c8bea0"/>
          {/* Windows — equal ~10px padding each side */}
          <rect x="18" y="22" width="20" height="13" rx="2" fill="#a8cce0" opacity="0.8"/>
          <rect x="42" y="22" width="20" height="13" rx="2" fill="#a8cce0" opacity="0.8"/>
          <rect x="66" y="22" width="20" height="13" rx="2" fill="#a8cce0" opacity="0.8"/>
          <rect x="90" y="22" width="14" height="13" rx="2" fill="#a8cce0" opacity="0.85"/>
          {/* HD badge */}
          {/* Accent stripe — centered at y=36 */}
          <rect x="8" y="36" width="104" height="3" fill="#b85c28" opacity="0.55"/>
          {/* Bottom trim */}
          <rect x="10" y="50" width="100" height="5" rx="2" fill="#b0a888"/>
          {/* Headlight — front right */}
          <circle cx="108" cy="36" r="4" fill="#f5e060" opacity="0.9"/>
          {/* Tail light — rear left */}
          <circle cx="12"  cy="46" r="3" fill="#f08050" opacity="0.8"/>
          {/* Wheels */}
          <circle cx="30"  cy="55" r="10" fill="#2e2a26"/><circle cx="30"  cy="55" r="6" fill="#807868"/><circle cx="27" cy="52" r="2" fill="rgba(255,255,255,0.35)"/>
          <circle cx="90"  cy="55" r="10" fill="#2e2a26"/><circle cx="90"  cy="55" r="6" fill="#807868"/><circle cx="87" cy="52" r="2" fill="rgba(255,255,255,0.35)"/>
        </svg>
      </div>

      {/* ── Pins (on the yellow dashes) ── */}
      {STOPS.map((s, i) => (
        <div key={s.id}
          className={`stop-pin${active === s.id ? ' pin-active' : ''}`}
          style={{ '--px': `${s.px}%`, '--py': `${s.py}%` }}>
          <button className="pin-card" onClick={() => go(s)} style={{ background: s.color, borderColor: 'rgba(0,0,0,0.35)', boxShadow: `3px 3px 0 rgba(0,0,0,0.35), 0 6px 18px rgba(0,0,0,0.25)` }}>
            <div className="pin-name">{s.name}</div>
          </button>
          <button className="pin-teardrop" onClick={() => go(s)} aria-label={s.name}>
            <svg viewBox="0 0 52 66" xmlns="http://www.w3.org/2000/svg">
              <filter id={`shadow-${s.id}`} x="-20%" y="-10%" width="140%" height="130%">
                <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.3"/>
              </filter>
              <path filter={`url(#shadow-${s.id})`}
                d="M26,63C26,63 5,41 5,26A21,21 0 0,1 47,26C47,41 26,63 26,63Z"
                fill={s.color}/>
              <circle cx="26" cy="26" r="10" fill="rgba(255,255,255,0.95)"/>
              <text x="26" y="30" textAnchor="middle" fontSize="10" fontWeight="800"
                fill={s.color} fontFamily="Inter, sans-serif" className="pin-number">{i + 1}</text>
            </svg>
          </button>
        </div>
      ))}

      {/* ── Hero ── */}
      <div className="hero">
        <p className="eyebrow">Hey there, I'm</p>
        <h1>Harshitha&nbsp;<span>Dhulipala</span></h1>
        <p className="hero-roles">Engineer · Builder · Explorer</p>
        <p className="hero-desc">Software engineer crafting thoughtful digital experiences.</p>
      </div>

      {/* ── Compass ── */}
      <div className="compass">
        <div className="compass-bubble">Austin, TX 📍</div>
        <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="38" fill="rgba(245,239,224,0.9)" stroke="#8b6e45" strokeWidth="1.5"/>
          <text x="40" y="14" textAnchor="middle" fontSize="9" fontWeight="700" fill="#b85c28">N</text>
          <text x="40" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fill="#5c4a2a">S</text>
          <text x="68" y="44" textAnchor="middle" fontSize="8" fontWeight="700" fill="#5c4a2a">E</text>
          <text x="12" y="44" textAnchor="middle" fontSize="8" fontWeight="700" fill="#5c4a2a">W</text>
          <polygon points="40,18 43,40 40,39 37,40" fill="#b85c28"/>
          <polygon points="40,62 43,40 40,41 37,40" fill="#7a6040"/>
          <circle cx="40" cy="40" r="3.5" fill="#3a2a10"/>
          <circle cx="40" cy="40" r="1.5" fill="#f5efe0"/>
        </svg>
      </div>

      {/* ── Socials ── */}
      <div className="socials">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
        </a>
        <a href="mailto:dhulipalafam@gmail.com" aria-label="Email">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
        </a>
      </div>

      {/* ── Mobile nav (shown on phones) ── */}
      <div className="mobile-nav">
        {STOPS.map((s) => (
          <button key={s.id} className="mobile-nav-card" onClick={() => go(s)}
            style={{ '--c': s.color }}>
            <span className="mnc-pin">
              <svg viewBox="0 0 32 42" xmlns="http://www.w3.org/2000/svg">
                <path d="M16,40C16,40 3,26 3,16A13,13 0 0,1 29,16C29,26 16,40 16,40Z" fill={s.color}/>
                <circle cx="16" cy="16" r="6" fill="rgba(255,255,255,0.9)"/>
              </svg>
            </span>
            <div className="mnc-text">
              <span className="mnc-name">{s.name}</span>
              <span className="mnc-tag">{s.tagline}</span>
            </div>
            <span className="mnc-arrow">→</span>
          </button>
        ))}
      </div>

    </div>
  )
}
