/**
 * Reusable Card surface — Tailwind styled.
 * Optional `hover` adds lift effect.
 */
export default function Card({ hover = false, className = '', children, ...props }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100 shadow-sm ${
        hover ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
