"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";

const content = {
  heading: [
    { text: "Done the job,", accent: false },
    { text: "not just advised on it.", accent: true },
  ],
  paragraphs: [
    "Huxley Advisory is run by someone who has led organisations, not just advised them. The person you meet is the person who does the work. No reports left in a drawer.",
    "We bring real-world operational experience to every engagement, ensuring that the strategy we build together is actually executable.",
  ],
  founder: {
    // TODO: replace with the client's real details.
    name: "Alex Mercer",
    roles: "Former COO at TechFlow, GM at RetailGroup. BCom, MBA.",
    location: "New Zealand · Est. 2024",
    image: "/images/hux.jpg",
  },
  cta: { label: "Have a chat", href: "/#contact" },
} as const;

const EASE_OUT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function About() {
  const root = useRef<HTMLElement>(null);
  const imageWrap = useRef<HTMLDivElement>(null);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const target = document.getElementById(href.replace("/#", ""));
    if (!target) return;
    event.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-about-content]", { visibility: "visible" });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
          })
          .fromTo(
            "[data-about-frame]",
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.3,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
            0,
          )
          .from("[data-about-word]", { yPercent: 115, duration: 1.1, stagger: 0.05 }, 0.2)
          .from("[data-about-item]", { y: 24, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.6);

        /* Slow parallax on the photo while the section scrolls past */
        gsap.fromTo(
          "[data-about-img]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: imageWrap.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-about-content]", { visibility: "visible" });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-stretch lg:gap-16 lg:px-12">
        {/* Photo: on desktop it stretches to match the height of the text column */}
        <div
          ref={imageWrap}
          data-about-content
          className="invisible lg:col-span-5 lg:h-full"
        >
          <div
            data-about-frame
            className="group relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-paper-alt lg:aspect-auto lg:h-full lg:min-h-[34rem]"
          >
            <div data-about-img className="absolute -inset-y-[8%] inset-x-0">
              <Image
                src={content.founder.image}
                alt={`Portrait of ${content.founder.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className={`object-cover object-top transition-transform duration-700 ${EASE_OUT} group-hover:scale-105`}
              />
            </div>
          </div>
        </div>

        {/* Copy: heading and paragraphs at the top, founder + CTA pinned to the bottom */}
        <div
          data-about-content
          className="invisible flex flex-col lg:col-span-7 lg:h-full"
        >
          <h2 className="font-display text-[clamp(2rem,3.4vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.035em] text-ink">
            {content.heading.map((part) => (
              <span key={part.text} className="block sm:whitespace-nowrap">
                {part.text.split(" ").map((word, index, all) => (
                  <Fragment key={`${word}-${index}`}>
                    <span className="inline-block overflow-hidden pb-[0.1em] align-top">
                      <span
                        data-about-word
                        className={`inline-block ${part.accent ? "text-moss" : ""}`}
                      >
                        {word}
                      </span>
                    </span>
                    {index < all.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            ))}
          </h2>

          <div className="mt-7 flex max-w-[38rem] flex-col gap-5">
            {content.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                data-about-item
                className="text-base font-medium leading-relaxed text-graphite sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Bottom row: founder card and CTA, centred on one line with clear space between */}
          <div
            data-about-item
            className="mt-10 flex flex-wrap items-center gap-5 border-t border-ink/10 pt-8 sm:gap-6 lg:mt-auto"
          >
            <div
              className={`grow basis-[18rem] rounded-2xl bg-paper px-6 py-5 transition-[transform,box-shadow] duration-500 ${EASE_OUT} hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(11,11,12,0.35)]`}
            >
              <p className="font-display text-lg font-bold tracking-tight text-ink">
                {content.founder.name}
              </p>
              <p className="mt-1 text-sm font-medium leading-snug text-graphite sm:text-base">
                {content.founder.roles}
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-moss">
                {content.founder.location}
              </p>
            </div>

            <div className="w-full sm:w-auto">
              <Link
                href={content.cta.href}
                onClick={(event) => handleAnchorClick(event, content.cta.href)}
                className="group relative isolate flex h-14 w-full items-center justify-center overflow-hidden rounded-full border-2 border-ink bg-ink px-9 text-sm font-semibold text-paper transition-[box-shadow,scale] duration-500 hover:shadow-[0_14px_30px_-14px_rgba(11,11,12,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent active:scale-[0.97] sm:w-auto sm:text-base"
              >
                <span
                  aria-hidden
                  className={`absolute inset-0 -z-10 origin-bottom scale-y-0 bg-moss transition-transform duration-500 ${EASE_OUT} group-hover:scale-y-100`}
                />
                <span className="relative block overflow-hidden leading-[1.4]">
                  <span
                    className={`block transition-transform duration-500 ${EASE_OUT} group-hover:-translate-y-full`}
                  >
                    {content.cta.label}
                  </span>
                  <span
                    aria-hidden
                    className={`absolute inset-0 block translate-y-full transition-transform duration-500 ${EASE_OUT} group-hover:translate-y-0`}
                  >
                    {content.cta.label}
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}