const workflow = ["Search", "Extract", "Analyze", "Interview", "Offer", "Onboard"];

export function SignalField() {
  return (
    <div className="signal-field" aria-hidden="true">
      <svg className="signal-svg" viewBox="0 0 720 520" role="presentation">
        <defs>
          <linearGradient id="signalLine" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#5eead4" />
            <stop offset="55%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <radialGradient id="signalNode" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path className="signal-path path-a" d="M56 112 C188 48 224 212 338 148 S520 74 664 148" />
        <path className="signal-path path-b" d="M72 352 C206 270 274 428 394 318 S536 246 654 352" />
        <path className="signal-path path-c" d="M122 84 L238 196 L346 146 L474 252 L620 198" />
        <path className="signal-path path-d" d="M112 428 L252 334 L384 382 L512 286 L654 414" />
        {[
          [86, 112],
          [238, 196],
          [346, 146],
          [474, 252],
          [620, 198],
          [252, 334],
          [384, 382],
          [512, 286],
        ].map(([cx, cy], index) => (
          <g className="signal-node" key={`${cx}-${cy}`} style={{ animationDelay: `${index * 0.22}s` }}>
            <circle cx={cx} cy={cy} r="18" fill="url(#signalNode)" opacity="0.28" />
            <circle cx={cx} cy={cy} r="4" fill="#f8fafc" />
          </g>
        ))}
      </svg>
      <div className="signal-radar">
        {workflow.map((step, index) => (
          <span key={step} style={{ transform: `rotate(${index * 60}deg) translateY(-88px)` }}>
            {step}
          </span>
        ))}
      </div>
      <div className="scanline" />
    </div>
  );
}
