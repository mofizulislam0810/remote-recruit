import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

export default function Hero() {
  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true })
  }, [])

  return (
    <section className="relative hero-gradient min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Decorative background circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-32 right-10 w-96 h-96 bg-[#06b6d4]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-24">
        <div
          data-aos="fade-down"
          data-aos-delay="100"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#06b6d4] text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
          The Future of Remote Work Starts Here
        </div>

        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
        >
          RemoteRecruit's{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#60a5fa]">
            Difference
          </span>
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="300"
          className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          RemoteRecruit is connecting the world with an easy-to-use platform that lets
          full-time, part-time, and freelance workers showcase their talents to businesses
          that need them. With no paywalls, no fees, and no barriers, there's nothing but
          you, your talents, and the next step in your career.
        </p>

        <div
          data-aos="fade-up"
          data-aos-delay="400"
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#features"
            className="px-8 py-3.5 rounded-full bg-[#06b6d4] text-white font-semibold text-base hover:bg-[#0891b2] transition-all duration-200 shadow-lg hover:shadow-[#06b6d4]/30 hover:shadow-xl hover:-translate-y-0.5"
          >
            Explore Features
          </a>
          <a
            href="#how-it-works"
            className="px-8 py-3.5 rounded-full border-2 border-white/30 text-white font-semibold text-base hover:border-white hover:bg-white/10 transition-all duration-200"
          >
            How It Works
          </a>
        </div>

        {/* Stats */}
        <div
          data-aos="fade-up"
          data-aos-delay="500"
          className="mt-16 grid grid-cols-3 gap-6 md:gap-12 border-t border-white/15 pt-10"
        >
          {[
            { value: '50K+', label: 'Active Candidates' },
            { value: '10K+', label: 'Companies Hiring' },
            { value: '195', label: 'Countries Covered' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-extrabold text-white">{stat.value}</div>
              <div className="text-sm text-white/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-16 md:h-24" fill="#ffffff">
          <path d="M0,60 C360,100 1080,0 1440,60 L1440,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  )
}
