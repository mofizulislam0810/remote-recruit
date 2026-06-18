export default function Hero() {
  return (
    <section
      className="relative overflow-hidden min-h-[520px] md:min-h-[600px]"
      style={{ background: 'linear-gradient(165deg, #14296b 0%, #1c3f93 45%, #2150ad 100%)' }}
    >
      {/* Decorative circles */}
      <div className="absolute top-[120px] -right-16 w-[420px] md:w-[620px] h-[420px] md:h-[620px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle at 40% 40%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 70%)' }} />
      <div className="absolute -top-44 left-16 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 60%, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 70%)' }} />
      <div className="absolute bottom-10 -left-32 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle at 60% 40%, rgba(56,160,210,0.18) 0%, rgba(56,160,210,0) 70%)' }} />

      {/* Content */}
      <div
        data-aos="fade-up"
        className="relative z-10 max-w-3xl mx-auto px-6 text-center pt-32 md:pt-[150px] pb-40 md:pb-[200px]"
      >
        <h1 className="text-white font-extrabold leading-tight mb-5 tracking-tight text-[clamp(2.2rem,5.5vw,3.6rem)]">
          RemoteRecruit's Difference
        </h1>
        <p
          data-aos="fade-up" data-aos-delay="150"
          className="text-white/[0.78] text-base md:text-[1.05rem] leading-relaxed max-w-2xl mx-auto"
        >
          RemoteRecruit is connecting the world with an easy-to-use platform that lets
          full-time, part-time, and freelance workers showcase their talents to businesses
          that need them. With no paywalls, no fees, and no barriers, there's nothing but
          you, your talents, and the next step in your career.
        </p>
      </div>

      {/* White wave */}
      <div className="absolute bottom-0 inset-x-0 leading-[0]">
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="w-full h-[110px] md:h-[170px] block">
          <path d="M0,140 C240,150 420,120 620,95 C840,68 1060,40 1440,80 L1440,200 L0,200 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  )
}
