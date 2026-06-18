import { useState } from 'react';
import { Plus } from 'lucide-react';
import Reveal from './Reveal';

const faqs: { question: string; answer: string }[] = [
  {
    question: 'How do I actually work with Jasmyn?',
    answer:
      'You message her on WhatsApp like a teammate. Tell her what you need in plain words and she handles the rest.',
  },
  {
    question: 'Is there a contract or setup fee?',
    answer:
      "No. It's a flat $200/month, no contracts, and you can cancel anytime.",
  },
  {
    question: 'What exactly can she do?',
    answer:
      'Instagram and social management, ad campaigns and creatives, email and SMS flows, plus content and copywriting.',
  },
  {
    question: 'How fast can she start?',
    answer:
      'Most accounts are set up and running within a day of sharing your brand details.',
  },
  {
    question: 'Do I need any technical skills?',
    answer:
      'None. There are no dashboards or tools to learn — everything happens in your chat.',
  },
  {
    question: 'What if I already have an agency?',
    answer:
      'Jasmyn can complement your team or fully replace it, with no development cost or technical setup.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative px-6 py-24 md:py-32">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14 md:mb-16">
          <p className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-600 mb-5">
            FAQ
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-gray-900 tracking-tight leading-[1.04]">
            Questions, <span className="italic text-fuchsia-500">answered</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={faq.question} delay={index * 70}>
                <div className="glass rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-lg md:text-xl font-medium text-gray-900">
                      {faq.question}
                    </span>
                    <Plus
                      size={20}
                      strokeWidth={2.5}
                      aria-hidden
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-45 text-fuchsia-500' : 'text-gray-400'
                      }`}
                    />
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-base md:text-lg text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
