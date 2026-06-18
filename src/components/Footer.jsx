import Container from './ui/Container'
import { LogoMark } from './ui/Logo'

const socials = [
  { label: 'Facebook', svg: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" /> },
  { label: 'Instagram', svg: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth={2} fill="none" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth={2} fill="none" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" /></> },
  { label: 'X', svg: <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth={2} strokeLinecap="round" /> },
  { label: 'Twitter', svg: <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" /> },
  { label: 'LinkedIn', svg: <><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" stroke="currentColor" strokeWidth={2} fill="none" /><circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth={2} fill="none" /></> },
  { label: 'Snapchat', svg: <path d="M12 2C8 2 5 5 5 9c0 2 .5 3.5 1 4.5-.5.5-2 1-2 2s2 1.5 2.5 2c0 .5-.5 1-1 1.5 1 .5 3 1 6.5 1s5.5-.5 6.5-1c-.5-.5-1-1-1-1.5.5-.5 2.5-1 2.5-2s-1.5-1.5-2-2c.5-1 1-2.5 1-4.5 0-4-3-7-7-7z" stroke="currentColor" strokeWidth={2} fill="none" strokeLinejoin="round" /> },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #1c3f8f 0%, #1a3a8f 60%, #18337d 100%)' }}>
      <div className="absolute -bottom-32 -right-20 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 70%)' }} />

      <Container className="py-12 md:py-14 flex flex-col sm:flex-row items-center justify-between gap-8 relative z-10">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 no-underline">
          <LogoMark size={48} />
          <div className="leading-[1.1]">
            <div className="text-[28px] font-extrabold text-white tracking-tight"><span className="text-[#22d3ee]">R</span>emote</div>
            <div className="text-[28px] font-extrabold text-white tracking-tight -mt-1"><span className="text-[#22d3ee]">R</span>ecruit</div>
          </div>
        </a>

        {/* Socials */}
        <div className="flex gap-2.5 flex-wrap justify-center">
          {socials.map((s) => (
            <a key={s.label} href="#" aria-label={s.label}
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 no-underline transition-all duration-200 hover:bg-[#06b6d4]/30 hover:text-white">
              <svg width="16" height="16" viewBox="0 0 24 24">{s.svg}</svg>
            </a>
          ))}
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 flex justify-center items-center relative z-10">
        <div className="shadow-[0_4px_16px_rgba(6,182,212,0.35)] rounded-[12px]">
          <LogoMark size={42} />
        </div>
      </div>
    </footer>
  )
}
