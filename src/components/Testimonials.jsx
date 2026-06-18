import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Senior Python Developer',
    company: 'Hired via RemoteRecruit',
    location: 'Singapore',
    avatar: 'SC',
    rating: 5,
    text: 'I landed my dream remote role at a US startup within 3 weeks of signing up. No recruiters, no fees — just a clean platform that actually works.',
    delay: 100,
  },
  {
    name: 'Marcus Johnson',
    role: 'CTO',
    company: 'PixelForge Inc.',
    location: 'London, UK',
    avatar: 'MJ',
    rating: 5,
    text: 'We scaled our engineering team from 5 to 30 across 12 countries in one year using RemoteRecruit. The quality of candidates is exceptional.',
    delay: 200,
  },
  {
    name: 'Amara Okonkwo',
    role: 'UX Designer',
    company: 'Freelancer',
    location: 'Lagos, Nigeria',
    avatar: 'AO',
    rating: 5,
    text: 'Finally a platform that doesn\'t treat African professionals as second-class. I\'ve had clients from Europe, US, and Asia through RemoteRecruit.',
    delay: 300,
  },
]

const avatarColors = [
  'from-[#06b6d4] to-[#0891b2]',
  'from-[#1a3a8f] to-[#1e4bb8]',
  'from-[#7c3aed] to-[#6d28d9]',
]

export default function Testimonials() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#e0f2fe] text-[#1a3a8f] text-sm font-semibold mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
            Real People,{' '}
            <span className="text-[#1a3a8f]">Real Results</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Thousands of candidates and employers have transformed their careers and teams with RemoteRecruit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              data-aos="fade-up"
              data-aos-delay={t.delay}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 card-hover relative"
            >
              <Quote size={32} className="text-[#1a3a8f]/15 absolute top-5 right-5" />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star key={si} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 text-sm leading-relaxed mb-6 relative z-10">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-gray-200 pt-4">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[i]} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-sm font-bold">{t.avatar}</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role} · {t.location}</div>
                  <div className="text-xs text-[#06b6d4] font-medium">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div
          data-aos="fade-up"
          data-aos-delay="400"
          className="mt-16 py-10 border-y border-gray-100"
        >
          <p className="text-center text-sm text-gray-400 mb-8 uppercase tracking-widest font-medium">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center">
            {['TechVision', 'GlobalHire Co.', 'NomadWorks', 'RemoteFirst', 'CloudScale'].map((company) => (
              <span key={company} className="text-gray-400 font-bold text-base md:text-lg hover:text-[#1a3a8f] transition-colors">
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
