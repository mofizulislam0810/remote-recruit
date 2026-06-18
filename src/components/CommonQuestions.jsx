import Container from './ui/Container'
import Button from './ui/Button'

const faqs = [
  {
    question: 'Do I have to sign a long-term contract?',
    answer:
      "Actually beard single-origin coffee, twee 90's PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage jean shorts 90's, Vice American Apparel try-hard food truck Shoreditch fap lomo Wes Anderson. Art party",
  },
  {
    question: 'Can I pay for a whole year?',
    answer:
      "Actually beard single-origin coffee, twee 90's PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage",
  },
  {
    question: 'What if I need help?',
    answer:
      "Actually beard single-origin coffee, twee 90's PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage jean shorts 90's, Vice American Apparel try-hard food truck Shoreditch fap lomo Wes Anderson. Art party",
  },
]

export default function CommonQuestions() {
  return (
    <section id="faq" className="bg-white pt-16 md:pt-20 pb-14 md:pb-[70px]">
      <Container>
        <h2 data-aos="fade-up" className="text-3xl md:text-4xl lg:text-[2.6rem] font-extrabold text-gray-900 mb-10 md:mb-12">
          Common Questions
        </h2>

        <div>
          {faqs.map((faq, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className={`mb-9 pb-9 ${i < faqs.length - 1 ? 'border-b border-gray-100' : ''}`}
            >
              <h3 className="text-[1.05rem] font-bold text-gray-900 mb-3 leading-snug">
                {faq.question}
              </h3>
              <p className="text-[0.97rem] text-gray-500 leading-[1.75] max-w-[840px]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div data-aos="fade-up" data-aos-delay="240">
          <Button as="a" href="#" variant="outlineNavy" size="md" className="!rounded-[10px] border-[#2563eb] text-[#2563eb] hover:!bg-[#2563eb]">
            More Questions
          </Button>
        </div>
      </Container>
    </section>
  )
}
