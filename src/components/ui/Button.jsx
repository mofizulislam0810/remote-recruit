/**
 * Reusable Button / link component — Tailwind styled.
 * Variants: primary (teal), navy, outline, ghost.
 */
const VARIANTS = {
  primary:
    'bg-[#06b6d4] text-white hover:bg-[#0891b2] shadow-lg hover:-translate-y-0.5',
  navy:
    'bg-gradient-to-br from-[#1d3a8f] to-[#2952a3] text-white hover:opacity-90',
  outlineNavy:
    'border-2 border-[#1d3a8f] text-[#1d3a8f] hover:bg-[#1d3a8f] hover:text-white',
  outlineTeal:
    'border-2 border-[#06b6d4] text-[#06b6d4] hover:bg-[#06b6d4] hover:text-white',
  signup:
    'bg-[#4fa3c4] text-white hover:bg-[#06b6d4] shadow-[0_2px_12px_rgba(79,163,196,0.3)]',
}

export default function Button({
  as = 'a',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const Tag = as
  const sizes = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-6 py-3 text-[15px]',
    lg: 'px-8 py-3.5 text-base',
  }
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold no-underline cursor-pointer transition-all duration-200 ${sizes[size]} ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
