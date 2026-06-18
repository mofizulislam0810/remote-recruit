import Container from './ui/Container'
import SectionHeading from './ui/SectionHeading'

/* Person-style avatar with gold ring (dark hair + skin tone) */
function PersonAvatar({ size = 48 }) {
  return (
    <div
      className="rounded-full bg-white shrink-0"
      style={{ width: size, height: size, border: '2.5px solid #fbbf24', padding: '2px' }}
    >
      <div className="w-full h-full rounded-full overflow-hidden relative" style={{ background: 'linear-gradient(180deg, #b8895f 0%, #9a6a42 100%)' }}>
        <div style={{ position: 'absolute', top: '-2px', left: '-2px', right: '-2px', height: '52%', background: 'radial-gradient(ellipse at center bottom, #1a0f08 0%, #2d1810 80%)', borderRadius: '50% 50% 45% 45%' }} />
        <div style={{ position: 'absolute', bottom: '6%', left: '50%', transform: 'translateX(-50%)', width: '58%', height: '52%', borderRadius: '50%', background: 'linear-gradient(160deg, #cfa074 0%, #a8764a 100%)' }} />
      </div>
    </div>
  )
}

export default function GlobalReach() {
  return (
    <section id="features" className="bg-white py-16 md:py-[70px] overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-[70px]">

          {/* ── Left: Text ── */}
          <div className="flex-1 w-full text-center lg:text-left" data-aos="fade-right">
            <SectionHeading
              pill="Global Reach"
              title="The First Fully Global Job Board, Anywhere, Ever"
              subtitle="RemoteRecruit connects candidates with opportunities around the world. With today's remote-first workforce, you need to be able to find the best jobs and the best people for them, wherever they may be."
              align="left"
              className="lg:items-start items-center"
            />
          </div>

          {/* ── Right: Framed mockup ── */}
          <div className="flex-1 w-full max-w-xl lg:max-w-none relative" data-aos="fade-left">
            {/* Outer soft frame */}
            <div
              className="relative rounded-3xl p-5 pb-20 sm:pb-[90px] shadow-[0_20px_60px_rgba(30,58,138,0.08)]"
              style={{ background: 'linear-gradient(160deg, #f8fafc 0%, #eef2f9 100%)' }}
            >
              {/* Blue dot top-left */}
              <div className="absolute top-3.5 left-3.5 w-4 h-4 rounded-full bg-[#2563eb] z-[5]" />

              {/* ── App window ── */}
              <div className="bg-white rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden flex ml-6 border border-[#eef2f7]">
                {/* Navy sidebar */}
                <div
                  className="w-[34px] flex flex-col items-center py-3.5 gap-3.5 shrink-0"
                  style={{ background: 'linear-gradient(180deg, #1a3a8f 0%, #1e4bb8 100%)' }}
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-[18px] h-[5px] rounded-[3px]" style={{ background: i === 1 ? '#06b6d4' : 'rgba(255,255,255,0.35)' }} />
                  ))}
                </div>

                {/* Main content */}
                <div className="flex-1 px-3.5 py-3">
                  <div className="flex justify-between items-start mb-2.5">
                    <div>
                      <div className="text-[8px] text-gray-400">Welcome Max</div>
                      <div className="text-sm font-extrabold text-gray-900">Let's Find Work</div>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 rounded-md px-2 py-1">
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth={2.5}><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
                      <span className="text-[7px] text-gray-400">Search</span>
                    </div>
                  </div>

                  <div className="flex gap-1.5 mb-2">
                    <div className="flex-1 flex items-center justify-between border border-gray-200 rounded-md px-2 py-1">
                      <span className="text-[7px] text-gray-400">Most Recent Jobs</span>
                      <span className="text-[7px] text-gray-400">▾</span>
                    </div>
                    <div className="flex-1 flex items-center gap-1 border border-gray-200 rounded-md px-2 py-1">
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth={2.5}><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
                      <span className="text-[7px] text-gray-400">Search</span>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-2.5">
                    {['UI/UX', 'Front End', 'Back End', 'Data Science', 'Sales'].map((tab, i) => (
                      <span key={tab} className={`text-[7px] px-1.5 py-[3px] rounded-[5px] font-semibold shrink-0 ${i === 0 ? 'bg-[#1a3a8f] text-white' : 'bg-gray-100 text-gray-500'}`}>
                        {tab}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2.5">
                    <div className="flex-[1.5]">
                      <div className="text-[8px] font-bold text-gray-400 mb-1.5">Recent Jobs</div>
                      <div className="border border-gray-100 rounded-lg p-2 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                        <div className="flex items-center gap-[3px] mb-[3px] flex-wrap">
                          <div className="w-3 h-3 rounded bg-[#1a3a8f]" />
                          <span className="text-[7px] font-bold text-gray-900">Bungie</span>
                          <span className="text-[6px] text-gray-400">/ HOURLY / 3 Months / English / 12h</span>
                          <span className="ml-auto text-[6px] px-1.5 py-px rounded-[3px] bg-[#dbeafe] text-[#1a3a8f] font-semibold">Applied</span>
                        </div>
                        <div className="text-[7px] font-semibold text-slate-700 mb-0.5">Senior UI/UX Designer needed for ongoing support</div>
                        <div className="text-[6px] text-gray-300">blah blah blah blah blah blah blah blah</div>
                      </div>
                    </div>

                    <div className="flex-1 bg-[#fafbfc] rounded-lg p-2">
                      <div className="text-[8px] font-bold text-gray-900 mb-1.5">Filter</div>
                      {[
                        { l: 'Full Time', c: false }, { l: 'Part Time', c: true },
                        { l: 'Hourly', c: false }, { l: 'Fixed Rate', c: true }, { l: 'Worldwide', c: false },
                      ].map((o) => (
                        <div key={o.l} className="flex items-center gap-1 mb-1">
                          <div className={`w-[9px] h-[9px] rounded-[2px] shrink-0 flex items-center justify-center ${o.c ? 'bg-[#1a3a8f]' : 'bg-white border border-gray-300'}`}>
                            {o.c && <span className="text-white text-[6px] leading-none">✓</span>}
                          </div>
                          <span className="text-[7px] text-slate-600">{o.l}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Teal R badge */}
              <div
                data-aos="zoom-in" data-aos-delay="350"
                className="absolute right-[-18px] w-16 h-16 rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(6,182,212,0.4)] z-30"
                style={{ top: '42%', background: 'linear-gradient(135deg, #22d3ee 0%, #0e7490 100%)' }}
              >
                <svg width="30" height="34" viewBox="0 0 30 34" fill="none">
                  <path d="M7 5 L7 29 M7 5 L18 5 C22 5 25 8 25 12 C25 16 22 19 18 19 L7 19 M16 19 L25 29" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* Candidate card 1 */}
            <div
              data-aos="fade-up" data-aos-delay="250"
              className="absolute bottom-[70px] left-[-10px] bg-white rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.12)] py-3 pl-3.5 pr-7 flex items-center gap-3.5 min-w-[230px] z-[25]"
            >
              <PersonAvatar size={48} />
              <div>
                <div className="text-[10px] font-bold text-[#d97706] uppercase tracking-wide mb-0.5">Python Developer</div>
                <div className="text-base font-bold text-gray-900">Felonious Gru</div>
              </div>
            </div>

            {/* Candidate card 2 */}
            <div
              data-aos="fade-up" data-aos-delay="400"
              className="absolute bottom-[-10px] right-[-10px] bg-white rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.12)] py-3 pl-3.5 pr-7 flex items-center gap-3.5 min-w-[230px] z-[25]"
            >
              <PersonAvatar size={48} />
              <div>
                <div className="text-[10px] font-bold text-[#06b6d4] uppercase tracking-wide mb-0.5">Front End Wizard</div>
                <div className="text-base font-bold text-gray-900">Mel Muselphiem</div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
