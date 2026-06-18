import { ArrowRight, Briefcase, User } from 'lucide-react'

export default function CTA() {
  return (
    <section id="about" className="hero-gradient py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 md:h-20" fill="#ffffff">
          <path d="M0,40 C480,0 960,80 1440,40 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#06b6d4] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-white rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
            Ready to Start Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06b6d4] to-[#60a5fa]">
              Remote Journey?
            </span>
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Join thousands of candidates and employers already transforming how the world works remotely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Candidate card */}
          <div
            data-aos="fade-right"
            data-aos-delay="100"
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-7 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#06b6d4] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <User size={22} className="text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">I'm a Candidate</h3>
            <p className="text-white/65 text-sm leading-relaxed mb-6">
              Showcase your talent, get discovered by global employers, and land your dream remote role.
              No fees, no limits.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#1a3a8f] font-semibold text-sm hover:bg-[#06b6d4] hover:text-white transition-all duration-200"
            >
              Create Profile <ArrowRight size={16} />
            </a>
          </div>

          {/* Employer card */}
          <div
            data-aos="fade-left"
            data-aos-delay="200"
            className="bg-[#06b6d4]/20 backdrop-blur-sm rounded-2xl p-7 border border-[#06b6d4]/30 hover:bg-[#06b6d4]/30 transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Briefcase size={22} className="text-[#1a3a8f]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">I'm an Employer</h3>
            <p className="text-white/65 text-sm leading-relaxed mb-6">
              Post jobs for free, search global talent, and build the remote team that will take your business to the next level.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#06b6d4] text-white font-semibold text-sm hover:bg-[#0891b2] transition-all duration-200"
            >
              Post a Job <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 md:h-20" fill="#111827">
          <path d="M0,60 C360,20 1080,80 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  )
}
