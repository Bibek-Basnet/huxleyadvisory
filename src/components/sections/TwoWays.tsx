"use client";

import { Fragment, useRef } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "motion/react";
import { Check } from "@phosphor-icons/react";
import { gsap, useGSAP } from "@/lib/gsap";

const content = {
  heading: "Two ways we help.",
  intro:
    "Each stands on its own. Choose one, or both together.",
  ways: [
    {
      id: "strategic-plan",
      number: "01",
      tab: "A strategic plan",
      question: "Need a plan your whole team actually understands?",
      title: "A strategic plan",
      text: "A short, practical plan that cuts through the noise. We help you define exactly where you are, where you want to be, and the concrete steps that will get you there. No 100-page decks-just a clear roadmap that aligns your team and drives execution.",
      points: ["Business plans", "Growth plans", "Planning days"],
      audience: "SMEs and Startups",
      cta: { label: "Explore Strategic Planning", href: "/#contact" }, // You can update this link later
    },
    {
      id: "senior-leader",
      number: "02",
      tab: "A part-time senior leader",
      question: "Need senior leadership without a full-time hire?",
      title: "A part-time senior leader",
      text: "An experienced General Manager or Operations lead embedded in your business one to three days a week. You get the strategic oversight, operational rigor, and calm leadership of a seasoned executive-without the overhead of a full-time salary.",
      points: ["Part-time GM", "Operations lead", "Leave cover"],
      audience: "Established Businesses",
      cta: { label: "Explore Part-time Leadership", href: "/#contact" }, // You can update this link later
    },
  ],
} as const;

export default function TwoWays() {
  const root = useRef<HTMLElement>(null);
  const words = content.heading.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-ways-content]", { visibility: "visible" });

        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
        });

        tl.from("[data-ways-word]", { yPercent: 115, duration: 1, stagger: 0.05 })
          .from("[data-ways-intro]", { y: 20, opacity: 0, duration: 0.8 }, 0.3)
          .fromTo(
            "[data-ways-card]",
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
            0.4
          );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-ways-content]", { visibility: "visible" });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <MotionConfig reducedMotion="user">
      {/* Added id="twoways" here */}
      <section
        id="twoways"
        ref={root}
        className="relative z-20 bg-paper pb-24 pt-20 sm:pb-32 sm:pt-28 lg:pt-32"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          
          {/* Header section */}
          <div data-ways-content className="invisible max-w-3xl">
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
              {words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="inline-block overflow-hidden pb-[0.1em] align-top">
                    <span
                      data-ways-word
                      className={`inline-block ${
                        index === words.length - 1 ? "text-moss" : ""
                      }`}
                    >
                      {word}
                    </span>
                  </span>
                  {index < words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </h2>
            <p
              data-ways-intro
              className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-graphite sm:text-lg lg:text-xl"
            >
              {content.intro}
            </p>
          </div>

          {/* Two Card Layout */}
          <div
            data-ways-content
            className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-8"
          >
            {content.ways.map((way) => (
              <div
                key={way.id}
                data-ways-card
                className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]"
              >
                {/* Accent Top Bar */}
                <div className="h-1.5 w-full bg-ink/5 transition-colors duration-500 group-hover:bg-moss" />
                
                <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-10">
                  {/* Top row with number and audience */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-2xl font-bold text-ink/20 transition-colors duration-500 group-hover:text-moss/40">
                      {way.number}
                    </span>
                    <span className="inline-flex w-fit items-center rounded-full border border-moss/20 bg-moss/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-moss">
                      {way.audience}
                    </span>
                  </div>

                  <div className="mt-6">
                    <p className="text-base font-semibold text-stone sm:text-lg">
                      {way.question}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(1.75rem,2.5vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
                      {way.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-base font-medium leading-relaxed text-graphite sm:text-lg">
                    {way.text}
                  </p>

                  {/* Includes list */}
                  <div className="mt-8 border-t border-ink/10 pt-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-stone">
                      Includes
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
                      {way.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-3 text-base font-semibold text-ink"
                        >
                          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-moss/10">
                            <Check size={14} weight="bold" className="text-moss" />
                          </div>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA at the bottom */}
                  <div className="mt-auto pt-8">
                    <motion.div
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 28 }}
                      className="w-full"
                    >
                      <Link
                        href={way.cta.href}
                        className="flex w-full items-center justify-center rounded-full bg-ink px-8 py-4 text-base font-semibold text-paper transition-colors duration-300 hover:bg-moss focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss lg:text-lg"
                      >
                        {way.cta.label}
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </MotionConfig>
  );
}