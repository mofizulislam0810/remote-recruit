import Button from './ui/Button'

export default function GetStarted() {
  const jobs = [
    { company: 'Bungie', companyColor: '#ef4444', tags: 'HOURLY  / Full Time  / 3 Months  / English  / 17h', title: 'Senior UI/UX Designer needed for ongoing support', desc: 'blah blah blah blah blah blah blah blah blah blah blah blah blah', light: true, applied: true },
    { company: 'The Vanguard', companyColor: '#fbbf24', tags: '$1,999  / 1 Week  / English  / 12h', title: 'Senior UI/UX Designer needed for ongoing support', desc: 'Banjo tote bag bicycle rights, High Life sartorial cray craft beer whatever street art fap.', light: false, applied: false },
    { company: 'New Monarchy', companyColor: '#ef4444', tags: 'HOURLY  / Full Time  / 3 Weeks  / English  / 12h', title: 'Senior UI/UX Designer needed for ongoing support', desc: 'Banjo tote bag bicycle rights, High Life sartorial cray...', light: true, applied: false },
  ]

  return (
    <section className="overflow-hidden relative py-14 md:py-[60px] pb-[70px]"
      style={{ background: 'linear-gradient(120deg, #eef2ff 0%, #e6ebfb 45%, #eef4fc 100%)' }}>
      {/* Decorative */}
      <div className="absolute top-[60px] -right-44 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle at 40% 40%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 70%)' }} />
      <div className="absolute bottom-[90px] right-[70px] w-[18px] h-[18px] rounded-full bg-[#2563eb] hidden md:block" />

      <div className="flex flex-col lg:flex-row items-center gap-10">

        {/* ── Left: App mockup (bleeds off left on desktop) ── */}
        <div className="flex-[1.5] w-full min-w-0 lg:min-w-[420px] relative px-5 lg:px-0" data-aos="fade-right">
          {/* Yellow circle */}
          <div className="w-16 h-16 rounded-full shadow-[0_6px_20px_rgba(251,191,36,0.35)] -mb-[18px] ml-[120px] lg:ml-[180px] relative z-[3]"
            style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }} />

          {/* App window */}
          <div className="bg-white rounded-2xl lg:rounded-l-none lg:rounded-r-2xl shadow-[0_20px_60px_rgba(30,58,138,0.14)] overflow-hidden flex h-[440px] lg:-ml-10">
            {/* Sidebar */}
            <div className="w-[110px] lg:w-32 flex flex-col py-5 shrink-0 pl-4 lg:pl-10"
              style={{ background: 'linear-gradient(180deg, #1a3a8f 0%, #1e4bb8 100%)' }}>
              <div className="px-3.5 mb-6">
                <div className="text-[13px] font-extrabold text-white leading-tight">Remote<br /><span className="text-[#06b6d4]">Recruit</span></div>
              </div>
              <div className="text-[9px] text-white/40 font-semibold tracking-[0.1em] px-3.5 mb-2.5">PAGES</div>
              {[{ label: 'Find Work', active: true }, { label: 'Your Jobs', active: false, badge: 3 }, { label: 'Settings', active: false }].map((item) => (
                <div key={item.label} className={`px-3.5 py-2.5 mx-2 rounded-lg flex items-center gap-[7px] ${item.active ? 'bg-[#06b6d4]/25' : ''}`}>
                  <div className={`w-4 h-4 rounded shrink-0 ${item.active ? 'bg-[#06b6d4]' : 'bg-white/25'}`} />
                  <span className={`text-[11px] leading-tight ${item.active ? 'text-white font-bold' : 'text-white/55'}`}>{item.label}</span>
                  {item.badge && <span className="ml-auto bg-red-500 text-white text-[9px] font-bold rounded-full px-1.5 py-px">{item.badge}</span>}
                </div>
              ))}
            </div>

            {/* Main */}
            <div className="flex-1 flex overflow-hidden">
              <div className="flex-[1.6] p-[18px] border-r border-gray-100 overflow-hidden">
                <div className="flex justify-between items-start mb-3.5">
                  <div>
                    <div className="text-[11px] text-gray-400">Welcome Max</div>
                    <div className="text-[22px] font-extrabold text-gray-900">Let's Find Work</div>
                  </div>
                  <div className="relative mt-1">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth={2}><path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" /></svg>
                    <span className="absolute -top-[3px] -right-[3px] w-3 h-3 rounded-full bg-[#06b6d4] text-white text-[7px] font-bold flex items-center justify-center">1</span>
                  </div>
                </div>
                <div className="flex gap-2 mb-3">
                  <div className="flex-1 flex items-center justify-between border border-gray-200 rounded-lg px-3 py-2">
                    <span className="text-[10px] text-gray-400">Most Recent Jobs</span><span className="text-[9px] text-gray-400">▾</span>
                  </div>
                  <div className="flex-1 flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-2">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth={2.5}><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
                    <span className="text-[10px] text-gray-400">Search</span>
                  </div>
                </div>
                <div className="flex gap-1.5 mb-3">
                  {['UI/UX', 'Front End', 'Back End', 'Data Science', 'Sales'].map((tab, i) => (
                    <span key={tab} className={`text-[9px] px-[9px] py-[5px] rounded-md font-semibold shrink-0 ${i === 0 ? 'bg-[#1a3a8f] text-white' : 'bg-gray-100 text-gray-500'}`}>{tab}</span>
                  ))}
                </div>
                <div className="text-[11px] font-bold text-gray-400 mb-2.5">Recent Jobs</div>
                {jobs.map((job, i) => (
                  <div key={i} className={`rounded-xl p-3 mb-2.5 ${job.light ? 'bg-white border border-[#eef2f7] shadow-[0_1px_6px_rgba(0,0,0,0.05)]' : 'shadow-[0_6px_20px_rgba(37,99,235,0.3)]'}`}
                    style={!job.light ? { background: 'linear-gradient(135deg, #1a3a8f, #2563eb)' } : undefined}>
                    <div className="flex items-center gap-1.5 mb-[5px]">
                      <div className={`w-[18px] h-[18px] rounded-[5px] shrink-0 ${job.light ? 'bg-gray-100' : 'bg-white/15'}`} />
                      <span className="text-[10px] font-bold" style={{ color: job.companyColor }}>{job.company}</span>
                      <span className={`text-[8px] ${job.light ? 'text-gray-400' : 'text-white/60'}`}>{job.tags}</span>
                      {job.applied && <span className="ml-auto text-[8px] px-[7px] py-0.5 rounded bg-[#dbeafe] text-[#1a3a8f] font-semibold">Applied</span>}
                    </div>
                    <div className={`text-[11px] font-bold mb-[3px] ${job.light ? 'text-gray-900' : 'text-white'}`}>{job.title}</div>
                    <div className={`text-[9px] leading-snug ${job.light ? 'text-gray-300' : 'text-white/65'}`}>{job.desc}</div>
                    {!job.light && (
                      <div className="flex gap-1.5 mt-2.5">
                        {['👤', '★', '—'].map((ic, j) => <div key={j} className="w-[22px] h-[22px] rounded-full bg-white/15 flex items-center justify-center text-[9px] text-white">{ic}</div>)}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Filter panel */}
              <div className="w-[150px] py-[18px] px-3.5 shrink-0 hidden sm:block">
                <div className="text-[13px] font-bold text-gray-900 mb-3.5">Filter</div>
                {[{ l: 'Full Time', c: false }, { l: 'Part Time', c: true }, { l: 'Hourly', c: false }, { l: 'Fixed Rate', c: true }, { l: 'Worldwide', c: false }, { l: 'Important', c: false }].map((o) => (
                  <div key={o.l} className="flex items-center gap-[7px] mb-[9px]">
                    <div className={`w-[13px] h-[13px] rounded-[3px] shrink-0 flex items-center justify-center ${o.c ? 'bg-[#1a3a8f]' : 'bg-white border border-gray-300'}`}>
                      {o.c && <span className="text-white text-[8px] leading-none">✓</span>}
                    </div>
                    <span className="text-[10px] text-slate-600">{o.l}</span>
                  </div>
                ))}
                <div className="flex gap-[5px] my-3.5">
                  <button className="flex-1 text-[9px] py-1.5 rounded-md bg-[#1a3a8f] text-white border-0 font-semibold">Unselect all</button>
                  <button className="flex-1 text-[9px] py-1.5 rounded-md bg-gray-100 text-slate-600 border-0 font-semibold">Select All</button>
                </div>
                <div className="text-xs font-bold text-gray-900 mb-2.5">Language</div>
                {['English', 'Anything'].map((lang, i) => (
                  <div key={lang} className="flex items-center gap-[7px] mb-2">
                    <div className="w-[13px] h-[13px] rounded-full shrink-0 bg-white" style={{ border: i === 0 ? '4px solid #1a3a8f' : '1px solid #cbd5e1' }} />
                    <span className="text-[10px] text-slate-600">{lang}</span>
                  </div>
                ))}
                <div className="text-[9px] text-[#06b6d4] mt-3 font-semibold">Reset all filters</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right: CTA text ── */}
        <div className="flex-1 w-full min-w-0 lg:min-w-[300px] px-5 lg:px-0 lg:pr-[60px] lg:pl-5 text-center lg:text-left" data-aos="fade-left">
          <div className="text-[15px] font-bold text-[#06b6d4] mb-4">Are you ready?</div>
          <h2 className="text-[clamp(2.2rem,4vw,3.2rem)] font-extrabold text-gray-900 leading-[1.1] mb-6">Help is only a few clicks away!</h2>
          <p className="text-gray-500 text-[1.1rem] leading-relaxed mb-9 max-w-[380px] mx-auto lg:mx-0">Click Below to get set up super quickly and find help now!</p>

          <a href="#" className="group inline-flex items-center gap-4 pl-4 pr-8 py-3.5 rounded-full bg-[#e0f7fa] text-gray-900 text-base font-bold no-underline shadow-[0_6px_24px_rgba(6,182,212,0.18)] transition-all duration-200 hover:bg-[#06b6d4] hover:text-white">
            <span className="w-11 h-11 rounded-full bg-[#06b6d4] flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </span>
            Get Started
          </a>
        </div>
      </div>
    </section>
  )
}
