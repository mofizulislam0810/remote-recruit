import Button from './ui/Button'

function CheckIcon() {
  return (
    <div className="w-5 h-5 rounded-full shrink-0 bg-[#1d3a8f] flex items-center justify-center mt-px">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </div>
  )
}

function XIcon() {
  return (
    <div className="w-5 h-5 rounded-full shrink-0 bg-[#cbd5e1] flex items-center justify-center mt-px">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round">
        <line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" />
      </svg>
    </div>
  )
}

const freeFeatures = [
  { label: '1 Active Job', included: true },
  { label: 'Basic List Placement', included: true },
  { label: 'Unlimited Job Applicants', included: false },
  { label: 'Invite Anyone to Apply to Your Jobs', included: false },
]

const premiumFeatures = [
  'Unlimited Job Posts',
  'Instant Job Post Approval',
  'Premium List Placement',
  'Unlimited Job Applicants',
]

const planBox = 'w-[130px] min-h-[120px] rounded-[14px] flex flex-col items-center justify-center shrink-0'

export default function CTA() {
  return (
    <section className="bg-white pt-14 md:pt-[60px] relative overflow-hidden">
      <div data-aos="fade-up" className="text-center mb-11 px-5 relative z-[3]">
        <h2 className="text-3xl md:text-[2.6rem] font-extrabold text-gray-900">Help Is One Click Away</h2>
      </div>

      {/* Blue wave behind cards */}
      <div className="absolute inset-x-0 bottom-0 h-[58%] z-[1]">
        <svg viewBox="0 0 1440 500" preserveAspectRatio="none" className="w-full h-full block">
          <defs>
            <linearGradient id="ctaBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a5298" />
              <stop offset="100%" stopColor="#1c3f8f" />
            </linearGradient>
          </defs>
          <path d="M0,70 C380,10 1020,90 1440,35 L1440,500 L0,500 Z" fill="url(#ctaBlue)" />
        </svg>
      </div>

      {/* Pricing cards */}
      <div className="max-w-4xl mx-auto px-5 sm:px-10 pb-[70px] flex flex-col sm:flex-row gap-6 justify-center relative z-[3]">

        {/* Free card */}
        <div data-aos="fade-up" data-aos-delay="100" className="flex-1 min-w-0 sm:min-w-[300px] max-w-md mx-auto sm:mx-0 bg-white rounded-[20px] shadow-[0_12px_40px_rgba(15,30,80,0.12)] p-7 flex flex-col">
          <div className="flex gap-6 mb-7">
            <div className={planBox} style={{ background: 'linear-gradient(135deg, #eaf1fe 0%, #dceafe 100%)' }}>
              <span className="text-[26px] font-extrabold text-[#3b82f6]">Free</span>
              <span className="text-[13px] text-gray-500 font-medium">Basic</span>
            </div>
            <div className="flex-1 flex flex-col gap-[13px] justify-center">
              {freeFeatures.map((f) => (
                <div key={f.label} className="flex items-start gap-2.5">
                  {f.included ? <CheckIcon /> : <XIcon />}
                  <span className={`text-sm font-medium leading-snug ${f.included ? 'text-gray-900' : 'text-gray-400'}`}>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
          <Button as="a" href="#" variant="outlineNavy" size="md" className="!rounded-xl w-full !py-3.5">Get Started</Button>
        </div>

        {/* Premium card */}
        <div data-aos="fade-up" data-aos-delay="200" className="flex-1 min-w-0 sm:min-w-[300px] max-w-md mx-auto sm:mx-0 bg-white rounded-[20px] shadow-[0_12px_40px_rgba(15,30,80,0.12)] p-7 flex flex-col">
          <div className="flex gap-6 mb-7">
            <div className={`${planBox} p-3`} style={{ background: 'linear-gradient(135deg, #eaf1fe 0%, #dceafe 100%)' }}>
              <div className="flex items-center gap-[5px] bg-white rounded-full pl-1 pr-2.5 py-1 mb-3 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
                <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#e0f2fe,#bae6fd)' }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M12 2C8 8 4 10 4 15a8 8 0 0016 0c0-5-4-7-8-13z" fill="#0891b2" /></svg>
                </div>
                <span className="text-xs font-bold text-gray-900">Premium</span>
              </div>
              <span className="text-2xl font-extrabold text-[#3b82f6]">$79.99</span>
              <span className="text-xs text-gray-500">Per Month</span>
            </div>
            <div className="flex-1 flex flex-col gap-[13px] justify-center">
              {premiumFeatures.map((f) => (
                <div key={f} className="flex items-center gap-2.5">
                  <CheckIcon />
                  <span className="text-sm font-medium text-gray-900">{f}</span>
                </div>
              ))}
            </div>
          </div>
          <Button as="a" href="#" variant="navy" size="md" className="!rounded-xl w-full !py-3.5">Get Started</Button>
        </div>
      </div>
    </section>
  )
}
