import { UserPlus, FileSearch, MessageCircle, CheckCircle } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    step: '01',
    title: 'Create Your Profile',
    description:
      'Sign up free in minutes. Build a rich profile showcasing your skills, experience, portfolio, and the type of work you\'re looking for.',
    forType: 'Candidates',
    delay: 100,
  },
  {
    icon: FileSearch,
    step: '02',
    title: 'Discover Opportunities',
    description:
      'Browse thousands of remote-first roles across industries and countries. Use smart filters to find exactly what fits your life.',
    forType: 'Candidates & Employers',
    delay: 200,
  },
  {
    icon: MessageCircle,
    step: '03',
    title: 'Connect Directly',
    description:
      'No middlemen. Candidates and employers connect directly through our platform — faster decisions, better relationships.',
    forType: 'Both',
    delay: 300,
  },
  {
    icon: CheckCircle,
    step: '04',
    title: 'Get Hired or Hire',
    description:
      'Land your dream remote role or find your ideal team member. RemoteRecruit makes the process seamless from search to signed.',
    forType: 'Employers',
    delay: 400,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-gradient py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#06b6d4] rounded-full blur-3xl" />
      </div>

      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 md:h-20" fill="#f8fafc">
          <path d="M0,40 C480,80 960,0 1440,40 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-semibold mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
            How RemoteRecruit Works
          </h2>
          <p className="text-white/70 text-lg leading-relaxed">
            From profile to placement in four simple steps. No complexity, no gatekeeping — just results.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.step}
              data-aos="fade-up"
              data-aos-delay={step.delay}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-white/20 z-0 -translate-x-1/2" />
              )}

              <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#06b6d4] flex items-center justify-center">
                    <step.icon size={22} className="text-white" />
                  </div>
                  <span className="text-3xl font-black text-white/20">{step.step}</span>
                </div>
                <span className="inline-block text-xs px-2.5 py-1 rounded-full bg-white/15 text-white/80 font-medium mb-3">
                  {step.forType}
                </span>
                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 md:h-20" fill="#ffffff">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  )
}
