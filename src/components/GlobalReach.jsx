import { Globe, Search, Star, Briefcase } from 'lucide-react'

function MockJobCard({ role, name, type, delay }) {
  return (
    <div
      data-aos="fade-left"
      data-aos-delay={delay}
      className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-md border border-gray-100 card-hover"
    >
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a3a8f] to-[#06b6d4] flex items-center justify-center flex-shrink-0">
        <span className="text-white text-xs font-bold">{name[0]}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-[#06b6d4] font-medium truncate">{type}</div>
        <div className="text-sm font-semibold text-gray-800 truncate">{name}</div>
      </div>
      <div className="flex items-center gap-1 text-yellow-400">
        <Star size={12} fill="currentColor" />
        <span className="text-xs text-gray-500">4.9</span>
      </div>
    </div>
  )
}

function MockAppUI() {
  return (
    <div className="relative">
      {/* Main app window */}
      <div
        data-aos="fade-left"
        data-aos-delay="100"
        className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden w-full max-w-xs mx-auto md:max-w-sm"
      >
        {/* App header */}
        <div className="bg-gradient-to-r from-[#0f2060] to-[#1e4bb8] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#06b6d4] flex items-center justify-center">
              <span className="text-white text-xs font-bold">R</span>
            </div>
            <span className="text-white text-xs font-semibold">Let's Find Work</span>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-400" />
            <div className="w-2 h-2 rounded-full bg-yellow-400" />
            <div className="w-2 h-2 rounded-full bg-green-400" />
          </div>
        </div>

        {/* Search bar mock */}
        <div className="px-4 py-3 border-b border-gray-100">
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
            <Search size={14} className="text-gray-400" />
            <span className="text-xs text-gray-400">Search jobs worldwide...</span>
          </div>
        </div>

        {/* Filter pills */}
        <div className="px-4 py-2 flex gap-2 border-b border-gray-50">
          {['All', 'Remote', 'Full-Time', 'Part-Time'].map((f, i) => (
            <span
              key={f}
              className={`text-xs px-2 py-1 rounded-full font-medium ${
                i === 0
                  ? 'bg-[#1a3a8f] text-white'
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              {f}
            </span>
          ))}
        </div>

        {/* Job listings */}
        <div className="p-4 space-y-3 bg-gray-50">
          {[
            { title: 'Python Developer', company: 'TechCorp', type: 'Remote · Full-Time' },
            { title: 'Front End Wizard', company: 'PixelStudio', type: 'Remote · Contract' },
            { title: 'UX Designer', company: 'DesignHub', type: 'Remote · Part-Time' },
          ].map((job, i) => (
            <div
              key={job.title}
              data-aos="fade-up"
              data-aos-delay={200 + i * 100}
              className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 card-hover"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#1a3a8f] to-[#06b6d4] flex items-center justify-center flex-shrink-0">
                  <Briefcase size={14} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-[#06b6d4] font-medium">{job.type}</div>
                  <div className="text-sm font-semibold text-gray-800 truncate">{job.company}</div>
                </div>
                <div className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">Apply</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating badge */}
      <div
        data-aos="zoom-in"
        data-aos-delay="500"
        className="absolute -bottom-4 -right-4 md:-right-8 bg-[#06b6d4] rounded-2xl px-4 py-3 shadow-xl text-white"
      >
        <div className="text-2xl font-extrabold">195</div>
        <div className="text-xs opacity-90">Countries</div>
      </div>

      {/* Globe badge */}
      <div
        data-aos="zoom-in"
        data-aos-delay="600"
        className="absolute -top-4 -left-4 md:-left-8 bg-white rounded-2xl px-4 py-3 shadow-xl border border-gray-100"
      >
        <Globe size={28} className="text-[#1a3a8f]" />
      </div>
    </div>
  )
}

export default function GlobalReach() {
  return (
    <section id="features" className="bg-white py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left" data-aos="fade-right">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#e0f2fe] text-[#1a3a8f] text-sm font-semibold mb-6">
              Global Reach
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              The First Fully Global Job Board,{' '}
              <span className="text-[#1a3a8f]">Anywhere, Ever</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              RemoteRecruit connects candidates with opportunities around the world.
              With today's remote-first workforce, you need to be able to find the best
              jobs and the best people for them, wherever they may be.
            </p>

            {/* Feature highlights */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: '🌍', text: 'Jobs in 195+ countries' },
                { icon: '⚡', text: 'Instant job matching' },
                { icon: '🔒', text: 'No fees, no paywalls' },
                { icon: '🤝', text: 'Direct connections' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a3a8f] text-white font-semibold hover:bg-[#0f2060] transition-all duration-200 hover:-translate-y-0.5 shadow-lg hover:shadow-[#1a3a8f]/30 hover:shadow-xl"
            >
              Browse Global Jobs
              <span>→</span>
            </a>
          </div>

          {/* App mockup */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <MockAppUI />
          </div>
        </div>
      </div>
    </section>
  )
}
