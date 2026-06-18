import Pill from './Pill'

/**
 * Reusable section heading block: optional pill + title + optional subtitle.
 * align: 'left' | 'center'
 */
export default function SectionHeading({
  pill,
  pillTone = 'sky',
  title,
  subtitle,
  align = 'left',
  light = false,
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'
  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {pill && (
        <Pill tone={pillTone} className="mb-5">
          {pill}
        </Pill>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.6rem] font-extrabold leading-tight ${
          light ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed max-w-2xl ${
            light ? 'text-white/70' : 'text-gray-500'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
