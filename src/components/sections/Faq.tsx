"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "@phosphor-icons/react";

const content = {
  headingStart: "Frequently asked",
  headingAccent: "questions.",
  intro: "Straight answers to what people ask us first. Still unsure?",
  link: { label: "Have a chat", href: "/#contact" },
  items: [
    {
      question: "What is fractional leadership?",
      answer:
        "A seasoned executive, of CEO, CFO, CMO or COO calibre, who joins your business part-time instead of as a full-time hire. They are in the room, on the decisions and accountable for results, so you get senior leadership without a full-time hire.",
    },
    {
      question: "How much of their time do we get?",
      answer:
        "We agree the role, the days and what success looks like before we start, so you know exactly what you are getting. The leader then joins your team a few days a week and owns the results.",
    },
    {
      question: "What is SROI, and who is it for?",
      answer:
        "SROI stands for Social Return on Investment. It puts a measurable value on the outcomes your work creates, so you can show funders and boards the real impact. It suits not-for-profit and purpose-led organisations that need funder-grade evidence and a story their board can stand behind.",
    },
    {
      question: "Do you work on retainer or by the project?",
      answer:
        "Either. We work on retainer or by the project, whichever suits your business, and we agree the scope before we start. You can take a strategic plan, a part-time senior leader, or both.",
    },
    {
      question: "Who will actually do the work?",
      answer:
        "The person you meet is the person who does the work. Every engagement is led by a senior operator who has run the function they now lead for you, with no juniors learning on your budget.",
    },
    {
      question: "What happens when the engagement ends?",
      answer:
        "We always agree a defined exit ramp. When the job is done, or you’re ready to hire, we hand over properly, and we stay on call for advice, check-ins or extra help when you need it. If we’re not the right fit, we’ll say so and point you to someone who is.",
    },
  ],
} as const;

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-paper py-20 sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8 lg:px-12">
        
        {/* Header & Intro */}
        <div className="mb-10 lg:mb-14">
          <h2 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.035em] text-ink">
            {content.headingStart}{" "}
            <span className="text-moss">{content.headingAccent}</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-graphite sm:text-lg">
            {content.intro}{" "}
            <Link
              href={content.link.href}
              className="font-bold text-ink underline decoration-ink/30 decoration-2 underline-offset-4 transition-colors duration-300 hover:text-moss hover:decoration-moss focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss"
            >
              {content.link.label}
            </Link>
          </p>
        </div>

        {/* Accordion List */}
        <ul className="flex flex-col gap-3">
          {content.items.map((item, index) => {
            const isOpen = open === index;
            return (
              <li key={item.question}>
                <div
                  data-open={isOpen}
                  className="group overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm transition-all duration-300 hover:border-ink/25 data-[open=true]:border-moss/50 data-[open=true]:shadow-md"
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-question-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-6 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss sm:px-6 sm:py-5 lg:px-8"
                    >
                      {/* Increased font size and added color transition */}
                      <span className="font-display text-lg font-bold leading-snug tracking-tight text-ink transition-colors duration-300 group-data-[open=true]:text-moss sm:text-xl lg:text-2xl">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-paper text-ink transition-all duration-300 group-hover:border-ink/20 group-data-[open=true]:rotate-45 group-data-[open=true]:border-moss group-data-[open=true]:bg-moss group-data-[open=true]:text-white motion-reduce:transition-none"
                      >
                        <Plus size={16} weight="bold" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    inert={!isOpen}
                    className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-in-out group-data-[open=true]:grid-rows-[1fr] motion-reduce:transition-none"
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl px-5 pb-5 pt-1 text-sm font-medium leading-relaxed text-graphite sm:px-6 sm:pb-6 sm:text-base lg:px-8 lg:pb-8 lg:text-lg">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}