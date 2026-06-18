import { DollarSign, Globe, Zap, Shield, Users, Award } from 'lucide-react'

const features = [
  {
    icon: DollarSign,
    title: 'No Fees, Ever',
    description:
      'Unlike other platforms, RemoteRecruit never charges candidates or employers. Zero paywalls, zero hidden costs — full access for everyone.',
    color: 'from-[#06b6d4] to-[#0891b2]',
    delay: 100,
  },
  {
    icon: Globe,
    title: 'Truly Global',
    description:
      'Job listings and talent from 195+ countries. Whether you\'re hiring a developer in Lagos or a designer in Tokyo, we\'ve got you covered.',
    color: 'from-[#1a3a8f] to-[#1e4bb8]',
    delay: 200,
  },
  {
    icon: Zap,
    title: 'Smart Matching',
    description:
      'Our AI-powered matching engine connects the right talent with the right roles instantly — saving hours of manual screening.',
    color: 'from-[#7c3aed] to-[#6d28d9]',
    delay: 300,
  },
  {
    icon: Shield,
    title: 'Verified Profiles',
    description:
      'Every candidate and company is verified. Build trust from the first interaction with our comprehensive profile verification system.',
    color: 'from-[#059669] to-[#047857]',
    delay: 400,
  },
  {
    icon: Users,
    title: 'All Work Types',
    description:
      'Full-time, part-time, freelance, contract — whatever your work arrangement, RemoteRecruit supports it all in one platform.',
    color: 'from-[#d97706] to-[#b45309]',
    delay: 500,
  },
  {
    icon: Award,
    title: 'Talent Showcase',
    description:
      'Rich candidate profiles let you showcase portfolios, skills, certifications, and work history to stand out from the crowd.',
    color: 'from-[#dc2626] to-[#b91c1c]',
    delay: 600,
  },
]

function FeatureCard({ icon: Icon, title, description, color, delay }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group bg-white rounded-2xl p-6 border border-gray-100 card-hover shadow-sm"
    >
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
      >
        <Icon size={22} className="text-white" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
    </div>
  )
}

export default function Features() {
  return (
    <section className="bg-gray-50 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#dbeafe] text-[#1a3a8f] text-sm font-semibold mb-4">
            Platform Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
            Everything You Need to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a3a8f] to-[#06b6d4]">
              Succeed Remotely
            </span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            RemoteRecruit is built from the ground up with both candidates and employers
            in mind — powerful, simple, and completely free.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
