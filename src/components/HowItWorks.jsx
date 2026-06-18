import Container from './ui/Container'
import SectionHeading from './ui/SectionHeading'

/* Person avatar (hair + face) */
function FaceAvatar({ size = 40, ring }) {
  return (
    <div
      className="rounded-full bg-white shrink-0"
      style={{ width: size, height: size, border: ring ? `2.5px solid ${ring}` : 'none', padding: ring ? '2px' : 0 }}
    >
      <div className="w-full h-full rounded-full overflow-hidden relative" style={{ background: 'linear-gradient(180deg, #b8895f 0%, #9a6a42 100%)' }}>
        <div style={{ position: 'absolute', top: '-2px', left: '-2px', right: '-2px', height: '52%', background: 'radial-gradient(ellipse at center bottom, #1a0f08 0%, #2d1810 80%)', borderRadius: '50% 50% 45% 45%' }} />
        <div style={{ position: 'absolute', bottom: '6%', left: '50%', transform: 'translateX(-50%)', width: '58%', height: '52%', borderRadius: '50%', background: 'linear-gradient(160deg, #cfa074 0%, #a8764a 100%)' }} />
      </div>
    </div>
  )
}

export default function HowItWorks() {
  const skillTags = ['Python Dev', 'Javascript', 'Front End', 'Back End', 'IOS Development', '+12']

  return (
    <section id="how-it-works" className="bg-white py-16 md:py-[70px]">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-[70px]">

          {/* ── Left: Text ── */}
          <div className="flex-1 w-full text-center lg:text-left" data-aos="fade-right">
            <SectionHeading
              pill="Custom Profile"
              title="Showcase Your Talents"
              subtitle="Personalize your profile with everything that makes you unique. Add an introductory video and other media for a personal touch that stands out to employers and candidates."
              className="lg:items-start items-center"
            />
          </div>

          {/* ── Right: Framed mockup ── */}
          <div className="flex-1 w-full max-w-xl lg:max-w-none relative" data-aos="fade-left">
            <div
              className="relative rounded-3xl pt-12 px-6 pb-8 shadow-[0_20px_60px_rgba(30,58,138,0.08)]"
              style={{ background: 'linear-gradient(160deg, #f8fafc 0%, #eef2f9 100%)' }}
            >
              <div className="absolute top-4 left-4 w-4 h-4 rounded-full bg-[#2563eb] z-[5]" />

              {/* Profile card */}
              <div className="rounded-[18px] overflow-hidden shadow-[0_12px_40px_rgba(30,58,138,0.12)] border border-[#eef2f7] bg-white">
                {/* Blue header */}
                <div className="px-5 pt-[18px] relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a3a8f 0%, #2563eb 100%)' }}>
                  {/* Coral blob */}
                  <div className="absolute -top-8 -right-5 w-[130px] h-[130px] opacity-90 blur-[1px]"
                    style={{ borderRadius: '54% 46% 58% 42% / 52% 48% 52% 48%', background: 'radial-gradient(circle at 35% 30%, #fbcfe8 0%, #f0abfc 35%, #c084fc 65%, #a855f7 100%)' }} />

                  <div className="mb-4 relative z-[2]">
                    <div className="text-[15px] font-extrabold text-white">102 Jobs Completed!</div>
                    <div className="text-[11px] text-white/60 mt-0.5">$120,000 Earned over 12 Months</div>
                  </div>

                  {/* White pill card + play */}
                  <div className="relative mb-4 z-[2]">
                    <div className="bg-white rounded-[14px] px-3.5 py-2.5 flex items-center gap-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.12)] max-w-[75%]">
                      <FaceAvatar size={40} />
                      <div className="flex-1">
                        <div className="text-[13px] font-bold text-gray-900">Dylan M.</div>
                        <div className="text-[10px] text-gray-400">Full Stack Developer</div>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
                      <button className="px-3 py-[5px] rounded-full bg-[#06b6d4] text-white text-[10px] font-bold border-0 shrink-0">Get Profile</button>
                    </div>
                    <div className="absolute top-1/2 right-0 w-[54px] h-[54px] rounded-full flex items-center justify-center shadow-[0_6px_20px_rgba(6,182,212,0.4)] z-[3]"
                      style={{ transform: 'translate(40%, -50%)', background: 'radial-gradient(circle at 40% 35%, rgba(34,211,238,0.95), rgba(37,99,235,0.85))' }}>
                      <svg width="16" height="18" viewBox="0 0 16 18"><polygon points="4,2 14,9 4,16" fill="#fff" /></svg>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-5 relative z-[2]">
                    {['Active', 'Reviews', 'Portfolio'].map((tab, i) => (
                      <div key={tab} className={`text-xs font-semibold pb-2.5 ${i === 0 ? 'text-[#06b6d4] border-b-2 border-[#06b6d4]' : 'text-white/50 border-b-2 border-transparent'}`}>
                        {tab}
                      </div>
                    ))}
                  </div>
                </div>

                {/* White body */}
                <div className="px-5 pt-[18px] pb-[22px] bg-white">
                  <div className="flex gap-6">
                    <div className="flex-1">
                      <div className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.08em] mb-2.5">About Dylan</div>
                      {[60, 80, 50].map((w, i) => <div key={i} className="h-[7px] rounded bg-[#eef2f7] mb-2" style={{ width: `${w}%` }} />)}
                    </div>
                    <div className="flex-[1.6]">
                      <div className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.08em] mb-2.5">Dylan's Bio</div>
                      {[100, 90, 70].map((w, i) => <div key={i} className="h-[7px] rounded bg-[#eef2f7] mb-2" style={{ width: `${w}%` }} />)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2 mt-5">
                {skillTags.map((tag) => (
                  <span key={tag} className="px-4 py-[7px] rounded-full border border-[#cfe0fb] bg-white text-[#1e40af] text-xs font-medium">{tag}</span>
                ))}
              </div>
            </div>

            {/* Floating right avatar */}
            <div
              data-aos="zoom-in" data-aos-delay="350"
              className="absolute -right-[22px] w-[70px] h-[70px] rounded-full p-0.5 bg-white shadow-[0_6px_24px_rgba(0,0,0,0.15)] z-30"
              style={{ top: '38%', border: '4px solid #06b6d4' }}
            >
              <div className="w-full h-full rounded-full overflow-hidden relative bg-gray-600">
                <div style={{ position: 'absolute', top: '-2px', left: '-2px', right: '-2px', height: '55%', background: 'radial-gradient(ellipse at center bottom, #111827 0%, #1f2937 80%)', borderRadius: '50% 50% 45% 45%' }} />
                <div style={{ position: 'absolute', bottom: '4%', left: '50%', transform: 'translateX(-50%)', width: '56%', height: '50%', borderRadius: '50%', background: 'linear-gradient(160deg, #c89060 0%, #8a5a30 100%)' }} />
              </div>
            </div>

            {/* Feedback card */}
            <div
              data-aos="fade-up" data-aos-delay="250"
              className="absolute bottom-[110px] -left-4 bg-white rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.12)] py-3 pl-3 pr-6 flex items-center gap-3 min-w-[230px] z-[25]"
            >
              <FaceAvatar size={44} ring="#fbbf24" />
              <div>
                <div className="text-[10px] font-bold text-[#06b6d4] uppercase tracking-wide mb-0.5">Past Client Feedback</div>
                <div className="text-[15px] font-extrabold text-gray-900">Best Developer Ever!</div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
