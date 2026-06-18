/**
 * Reusable section eyebrow/badge pill — Tailwind styled.
 * tone: 'sky' (default light-blue) | 'teal' | 'white'
 */
const TONES = {
  sky: 'bg-[#e0f2fe] text-[#0369a1]',
  teal: 'bg-[#e0f7fa] text-[#0891b2]',
  white: 'bg-white/15 text-white',
}

export default function Pill({ tone = 'sky', className = '', children }) {
  return (
    <span
      className={`inline-block px-[18px] py-1.5 rounded-full text-sm font-semibold ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
