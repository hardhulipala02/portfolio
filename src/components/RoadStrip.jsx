export default function RoadStrip() {
  return (
    <div className="road-strip" aria-hidden>
      <div className="road-dash-row">
        {Array.from({ length: 24 }).map((_, i) => <span key={i} className="road-dash" />)}
      </div>
      <div className="road-van">
        <svg viewBox="0 0 120 66" xmlns="http://www.w3.org/2000/svg">
          {/* Body — flat front, equally rounded all corners */}
          <rect x="8" y="18" width="104" height="36" rx="6" fill="#f0e8d0"/>
          {/* Roof rack */}
          <rect x="14" y="14" width="93" height="5" rx="2" fill="#c8bea0"/>
          {/* Windows — equal ~10px padding each side */}
          <rect x="18" y="22" width="20" height="13" rx="2" fill="#a8cce0" opacity="0.8"/>
          <rect x="42" y="22" width="20" height="13" rx="2" fill="#a8cce0" opacity="0.8"/>
          <rect x="66" y="22" width="20" height="13" rx="2" fill="#a8cce0" opacity="0.8"/>
          <rect x="90" y="22" width="14" height="13" rx="2" fill="#a8cce0" opacity="0.85"/>
          {/* HD badge */}
          {/* Accent stripe — centered */}
          <rect x="8" y="36" width="104" height="3" fill="#b85c28" opacity="0.55"/>
          {/* Bottom trim */}
          <rect x="10" y="50" width="100" height="5" rx="2" fill="#b0a888"/>
          {/* Headlight */}
          <circle cx="108" cy="36" r="4" fill="#f5e060" opacity="0.9"/>
          {/* Tail light */}
          <circle cx="12"  cy="46" r="3" fill="#f08050" opacity="0.8"/>
          {/* Wheels */}
          <circle cx="30" cy="55" r="10" fill="#2e2a26"/><circle cx="30" cy="55" r="6" fill="#807868"/><circle cx="27" cy="52" r="2" fill="rgba(255,255,255,0.35)"/>
          <circle cx="90" cy="55" r="10" fill="#2e2a26"/><circle cx="90" cy="55" r="6" fill="#807868"/><circle cx="87" cy="52" r="2" fill="rgba(255,255,255,0.35)"/>
          {/* Smoke */}
          <circle cx="-2" cy="30" r="5" fill="rgba(180,180,180,0.45)" className="rs-puff rs-p1"/>
          <circle cx="-12" cy="24" r="7" fill="rgba(180,180,180,0.32)" className="rs-puff rs-p2"/>
          <circle cx="-24" cy="18" r="9" fill="rgba(180,180,180,0.2)" className="rs-puff rs-p3"/>
        </svg>
      </div>
    </div>
  )
}
