'use client';

import React, { useState } from 'react';

const FAQ_ITEMS = [
  {
    question: 'What Makes ASYS Distinguished in the Solar Industry?',
    answer:
      'ASYS focuses on delivering solar energy solutions designed around customer requirements, dependable project execution, and long-term performance.',
  },
  {
    question: 'What Services Does ASYS Provide?',
    answer:
      'ASYS provides solar energy solutions and project support. Contact the ASYS team to discuss the services and system configuration suited to your requirements.',
  },
  {
    question: 'Why Should I Choose ASYS as My Solar Energy Partner?',
    answer:
      'Choose ASYS to discuss a solar solution aligned with your energy needs, site conditions, project goals, and expected outcomes.',
  },
  {
    question: 'How Does ASYS Support Sustainability?',
    answer:
      'By supporting the adoption of solar energy, ASYS helps customers explore renewable energy options and reduce reliance on conventional electricity sources.',
  },
  {
    question: 'Can ASYS Handle Large-Scale Solar Projects?',
    answer:
      'ASYS can discuss project requirements, scale, site considerations, and delivery expectations to determine an appropriate solar project approach.',
  },
];

export default function FrequentlyAskedQuestions() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="faq-heading"
      className="surface-grid bg-background pb-12 pt-8 md:pb-16 md:pt-10"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <h2
          id="faq-heading"
          className="mb-8 text-center text-4xl font-normal tracking-tight text-primary md:mb-12 md:text-5xl 2xl:text-[3.875rem]"
        >
          FAQ&apos;s
        </h2>

        <div className="border-x border-t border-primary/15">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <article key={item.question} className="border-b border-primary/15 bg-white">
                <h3>
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex min-h-[65px] w-full items-center justify-between gap-6 px-4 py-4 text-left text-base font-medium text-foreground transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent md:px-6 md:text-lg 2xl:text-xl"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`h-[10px] w-[10px] shrink-0 border-b border-r border-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-[225deg]' : '-translate-y-0.5 rotate-45'
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`px-4 text-sm leading-relaxed text-foreground/75 transition-[padding] duration-300 md:px-6 md:text-base ${
                        isOpen ? 'pb-5' : 'pb-0'
                      }`}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
