// Decorative tennis-court lines (top-down, to scale: 23.77m x 10.97m doubles court),
// tilted slightly in perspective. Hidden from assistive tech.
export default function CourtMotif({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <svg
        viewBox="-20 -20 2417 1137"
        className="court-motif absolute -right-[30%] top-[8%] w-[150%] max-w-none sm:-right-[12%] sm:w-[95%] lg:-right-[6%] lg:top-[4%] lg:w-[72%]"
        style={{ transform: 'perspective(1400px) rotateX(48deg) rotateZ(-8deg)', transformOrigin: 'center' }}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      >
        <g vectorEffect="non-scaling-stroke">
          {/* Doubles boundary */}
          <rect x="0" y="0" width="2377" height="1097" vectorEffect="non-scaling-stroke" />
          {/* Singles sidelines */}
          <line x1="0" y1="137" x2="2377" y2="137" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1="960" x2="2377" y2="960" vectorEffect="non-scaling-stroke" />
          {/* Service lines */}
          <line x1="548" y1="137" x2="548" y2="960" vectorEffect="non-scaling-stroke" />
          <line x1="1829" y1="137" x2="1829" y2="960" vectorEffect="non-scaling-stroke" />
          {/* Centre service line */}
          <line x1="548" y1="548" x2="1829" y2="548" vectorEffect="non-scaling-stroke" />
          {/* Centre marks */}
          <line x1="0" y1="548" x2="30" y2="548" vectorEffect="non-scaling-stroke" />
          <line x1="2347" y1="548" x2="2377" y2="548" vectorEffect="non-scaling-stroke" />
          {/* Net */}
          <line x1="1188" y1="-20" x2="1188" y2="1117" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
    </div>
  )
}
