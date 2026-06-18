/**
 * Reusable max-width container with responsive horizontal padding.
 */
export default function Container({ className = '', children, ...props }) {
  return (
    <div
      className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
