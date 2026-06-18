/**
 * RemoteRecruit brand logo.
 *
 * `LogoMark` is the standalone badge: a gradient rounded square holding a clean
 * geometric "R" whose leg terminates in a small node — a nod to the remote /
 * networked-hiring theme. `Logo` pairs the mark with the stacked wordmark.
 */

let gid = 0

export function LogoMark({ size = 40, className = '' }) {
  // Unique gradient ids so multiple marks on one page don't collide.
  const id = `rr-logo-${(gid += 1)}`
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={`shrink-0 ${className}`}
      role="img"
      aria-label="RemoteRecruit"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#0e7490" />
        </linearGradient>
      </defs>

      {/* Badge */}
      <rect x="1" y="1" width="38" height="38" rx="11" fill={`url(#${id}-bg)`} />
      {/* Soft top highlight for depth */}
      <rect x="1" y="1" width="38" height="19" rx="11" fill="white" fillOpacity="0.12" />

      {/* Geometric "R" */}
      <path
        d="M14 29 L14 11 L23 11 C26.3 11 28.5 13.4 28.5 16.5 C28.5 19.6 26.3 22 23 22 L14 22"
        stroke="white"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.5 22 L27.5 29"
        stroke="white"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Node accent at the end of the leg */}
      <circle cx="28" cy="29.4" r="2.4" fill="white" />
    </svg>
  )
}

export default function Logo({ markSize = 40, className = '', textClass = '' }) {
  return (
    <a href="#" className={`flex items-center gap-2.5 no-underline group ${className}`}>
      <LogoMark size={markSize} className="transition-transform duration-300 group-hover:scale-105" />
      <div className={`flex flex-col leading-[1.05] ${textClass}`}>
        <span className="font-extrabold text-lg tracking-tight">
          <span className="text-[#22d3ee]">R</span><span className="text-white">emote</span>
        </span>
        <span className="font-extrabold text-lg tracking-tight -mt-0.5">
          <span className="text-[#22d3ee]">R</span><span className="text-white">ecruit</span>
        </span>
      </div>
    </a>
  )
}
