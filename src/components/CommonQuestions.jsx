import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Is RemoteRecruit really free to use?',
    answer:
      'Yes, completely. RemoteRecruit is 100% free for both candidates and employers. We believe talent should be accessible to everyone, so we\'ve eliminated all paywalls, premium tiers, and hidden fees. You get full access from day one.',
  },
  {
    question: 'What types of jobs can I find on RemoteRecruit?',
    answer:
      'RemoteRecruit supports full-time, part-time, freelance, and contract positions. We cover a wide range of industries including technology, design, marketing, finance, customer support, writing, and more. All roles are remote-friendly.',
  },
  {
    question: 'How does the global job matching work?',
    answer:
      'Our AI-powered matching engine analyzes your profile — skills, experience, preferred work type, time zone availability, and salary expectations — and surfaces the most relevant opportunities from our global database. You can also search manually using our advanced filters.',
  },
  {
    question: 'Can employers outside the US post jobs on RemoteRecruit?',
    answer:
      'Absolutely. RemoteRecruit is a globally inclusive platform. Employers from 195+ countries can post jobs and search for talent worldwide. There are no regional restrictions — if you can hire remotely, RemoteRecruit works for you.',
  },
  {
    question: 'How does candidate verification work?',
    answer:
      'Candidates can verify their identity, work experience, and credentials through our integrated verification system. Verified profiles receive a badge that signals trust to employers. Verification is optional but significantly increases your visibility.',
  },
  {
    question: 'How long does it take to find a remote job through RemoteRecruit?',
    answer:
      'It varies based on your field, experience level, and job market conditions. Many candidates report receiving interview invitations within days of completing their profiles. On average, RemoteRecruit users find a position within 3–6 weeks.',
  },
  {
    question: 'Can I use RemoteRecruit if I\'m a freelancer looking for short-term projects?',
    answer:
      'Yes! RemoteRecruit is built for all work types. You can set your profile to showcase freelance availability, specify your hourly rate, and filter job listings to show only contract and project-based work.',
  },
  {
    question: 'How does RemoteRecruit make money if it\'s free?',
    answer:
      'We\'re currently focused on growth and community building. In the future, we plan to offer optional premium analytics tools for employers and enhanced visibility features for candidates — always keeping the core platform free for everyone.',
  },
]

function FAQItem({ question, answer, index }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 60}
      className="border border-gray-200 rounded-2xl overflow-hidden transition-all duration-200 hover:border-[#1a3a8f]/30"
    >
      <button
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-gray-50/80 transition-colors duration-200"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-gray-900 pr-4 text-sm md:text-base leading-snug">
          {question}
        </span>
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen ? 'bg-[#1a3a8f] rotate-180' : 'bg-gray-100'
          }`}
        >
          <ChevronDown size={16} className={isOpen ? 'text-white' : 'text-gray-500'} />
        </div>
      </button>

      <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
        <div className="px-6 pb-5 bg-white border-t border-gray-100">
          <p className="text-gray-600 text-sm leading-relaxed pt-4">{answer}</p>
        </div>
      </div>
    </div>
  )
}

export default function CommonQuestions() {
  return (
    <section id="pricing" className="bg-gray-50 py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#dbeafe] text-[#1a3a8f] text-sm font-semibold mb-4">
            Common Questions
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
            Frequently Asked{' '}
            <span className="text-[#1a3a8f]">Questions</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Have more questions? Our team is always happy to help. Reach us through the contact form below.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <FAQItem key={faq.question} {...faq} index={index} />
          ))}
        </div>

        <div data-aos="fade-up" data-aos-delay="200" className="text-center mt-12">
          <p className="text-gray-500 mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a3a8f] text-white font-semibold hover:bg-[#0f2060] transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  )
}
