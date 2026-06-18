import { CheckCircle2 } from 'lucide-react'
import Container from './ui/Container'
import SectionHeading from './ui/SectionHeading'
import Button from './ui/Button'

const featureItems = [
  'Up to 25 active job posts',
  'Premium Placement & Visibility',
  'Messaging anyone, unlimited',
  'Unlimited invites',
  'View all applicants',
  'Unlimited invites to jobseekers',
]

export default function Features() {
  return (
    <section className="bg-white py-16 md:py-20 overflow-hidden">
      <Container>
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">

          {/* ── Left: Membership card mockup ── */}
          <div className="flex-1 w-full max-w-md lg:max-w-none relative pb-24 lg:pb-[100px]" data-aos="fade-right">
            <div className="absolute -top-2.5 left-7 w-4 h-4 rounded-full bg-[#2563eb]" />

            <div className="bg-white rounded-[20px] shadow-[0_8px_40px_rgba(0,0,0,0.09)] p-7 pb-6 border border-gray-100 relative max-w-[380px] mx-auto lg:mx-0">
              <div className="text-xs text-gray-400 mb-1 font-medium">Your Membership Tier</div>
              <div className="text-[26px] font-extrabold text-[#1a3a8f] mb-5">Premium</div>
              <div className="text-[10px] font-bold text-gray-400 tracking-[0.1em] uppercase mb-3">Features</div>

              <div className="flex flex-col gap-2.5 mb-6">
                {featureItems.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 size={18} className="text-[#06b6d4] shrink-0" strokeWidth={2.5} />
                    <span className="text-sm text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              {/* Teal R badge */}
              <div
                data-aos="zoom-in" data-aos-delay="300"
                className="absolute top-7 -right-7 w-[60px] h-[60px] rounded-full flex items-center justify-center shadow-[0_6px_20px_rgba(6,182,212,0.45)] z-10"
                style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)' }}
              >
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M10 8 L10 24 M10 8 L20 8 C23 8 25 10 25 13 C25 16 23 18 20 18 L10 18 M18 18 L25 24" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* Payment card */}
            <div
              data-aos="fade-up" data-aos-delay="200"
              className="absolute bottom-0 left-5 right-10 bg-white rounded-[14px] shadow-[0_6px_30px_rgba(0,0,0,0.09)] px-[18px] py-3.5 flex items-center gap-3.5 border border-gray-100 max-w-[340px]"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #003087 0%, #009cde 100%)' }}>
                <span className="text-white text-sm font-black italic font-serif">P</span>
              </div>
              <div>
                <div className="text-[11px] text-gray-400 font-medium mb-0.5">Upcoming Payment In...</div>
                <div className="text-base font-bold text-gray-900">14 Days — $79.99</div>
              </div>
            </div>
          </div>

          {/* ── Right: Text ── */}
          <div className="flex-1 w-full text-center lg:text-left" data-aos="fade-left">
            <SectionHeading
              pill="Actually Fee Free"
              pillTone="teal"
              title="Fee-Free Forever"
              subtitle="We don't charge you fees and we don't put up paywalls. We're the bridge that connects job opportunities with the best candidates, with no middleman involved."
              className="lg:items-start items-center mb-2"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
