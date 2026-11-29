"use client";

import { Fragment, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const content = {
  headline: [
    { text: "A clear plan, a senior leader", accent: false },
    { text: "or both.", accent: true },
  ],
  body: "We write practical strategic plans and provide experienced leaders part-time for NZ businesses. Take one, or combine them. No templated frameworks, just senior operators who have run the functions they now lead.",
  image: { src: "/images/hero.jpg", alt: "" },
  about: {
    heading: "Done the job, not just advised on it.",
    paragraphs: [
      "Huxley Advisory is run by someone who has led organisations, not just advised them. The person you meet is the person who does the work. No reports left in a drawer.",
      "We bring real-world operational experience to every engagement, ensuring that the strategy we build together is actually executable.",
    ],
    founderName: "Alex Mercer",
    founderRoles: "Former COO at TechFlow, GM at RetailGroup. BCom, MBA.",
    location: "New Zealand · Est. 2024",
    founderImage: "/images/hux.jpg", // Ensure this exists in public/images
    ctas: [
      {
        label: "How it works",
        href: "/#method",
        variant: "outline",
      },
      {
        label: "Have a chat",
        href: "/#contact",
        variant: "solid",
      },
    ],
  },
} as const;

type CtaProps = {
  label: string;
  href: string;
  variant: "solid" | "outline";
};

function Cta({ label, href, variant }: CtaProps) {
  const reduceMotion = useReducedMotion();

  const styles =
    variant === "solid"
      ? "bg-paper text-ink hover:bg-sage"
      : "border border-paper/30 text-paper hover:border-paper hover:bg-paper/10";

  return (
    <motion.div
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className="w-full sm:w-auto"
    >
      <Link
        href={href}
        className={`flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage xl:text-[17px] ${styles}`}
      >
        {label}
      </Link>
    </motion.div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      const startBox = () => {
        const el = slot.current;
        if (!el) return { left: 0, top: 0, width: 0, height: 0 };
        return {
          left: el.offsetLeft,
          top: el.offsetTop,
          width: el.offsetWidth,
          height: el.offsetHeight,
        };
      };

      const syncPanel = (self: ScrollTrigger) => {
        if (panel.current) {
          panel.current.dataset.on = self.progress >= 0.4 ? "true" : "false";
        }
      };

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-hero-content]", { visibility: "visible" });

        const intro = gsap.timeline({ defaults: { ease: "power4.out" } });

        intro
          .from("[data-hero-word]", { yPercent: 115, duration: 1.1, stagger: 0.05 }, 0.2)
          .fromTo(
            "[data-hero-box]",
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.3,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
            0.3,
          )
          .from("[data-hero-fade]", { y: 20, opacity: 0, duration: 0.9 }, 0.9);

        const zoom = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate: syncPanel,
            onRefresh: syncPanel,
          },
        });

        zoom
          .fromTo(
            "[data-hero-box]",
            {
              left: () => startBox().left,
              top: () => startBox().top,
              width: () => startBox().width,
              height: () => startBox().height,
              borderRadius: 20,
            },
            {
              left: 0,
              top: 0,
              width: () => frame.current?.clientWidth ?? window.innerWidth,
              height: () => frame.current?.clientHeight ?? window.innerHeight,
              borderRadius: 0,
              ease: "none",
              duration: 0.4,
            },
            0,
          )
          .fromTo(
            "[data-hero-shade]",
            { opacity: 0 },
            { opacity: 1, ease: "none", duration: 0.4 },
            0,
          )
          .fromTo(
            "[data-hero-head], [data-hero-foot]",
            { autoAlpha: 1, y: 0 },
            {
              autoAlpha: 0,
              y: (index: number) => (index === 0 ? -30 : 30),
              ease: "none",
              duration: 0.08,
            },
            0.02,
          )
          .fromTo(
            "[data-about-item]",
            { y: 30, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, ease: "none", duration: 0.07, stagger: 0.03 },
            0.42,
          );

        zoom.to({}, { duration: 0.4 }, 0.6);

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-hero-content]", { visibility: "visible" });
        gsap.set("[data-hero-box]", { ...startBox(), borderRadius: 20 });
        if (panel.current) panel.current.dataset.on = "true";
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setOffset({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * -20,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * -20,
    });
  };

  const resetPointer = () => setOffset({ x: 0, y: 0 });

  return (
    <section
      ref={root}
      className="relative h-[305svh] bg-paper motion-reduce:h-auto"
    >
      <div
        ref={frame}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        className="sticky top-0 isolate flex h-svh w-full flex-col overflow-hidden motion-reduce:static motion-reduce:h-auto"
      >
        <div
          data-hero-box
          className="absolute z-0 overflow-hidden bg-paper-alt"
        >
          <motion.div
            animate={{ x: offset.x, y: offset.y }}
            transition={{ type: "spring", stiffness: 60, damping: 20, mass: 0.6 }}
            className="absolute -inset-3"
          >
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              preload
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-ink/10" />
          <div
            data-hero-shade
            className="absolute inset-0 bg-ink/85 opacity-0"
          />
        </div>

        <div
          data-hero-head
          data-hero-content
          className="invisible relative z-10 mx-auto w-full max-w-7xl px-5 pt-[120px] sm:px-8 sm:pt-[140px] lg:px-12 lg:pt-[180px]"
        >
          <h1 className="font-display text-[1.5rem] font-bold leading-[1.08] tracking-[-0.03em] text-ink min-[420px]:text-[1.75rem] sm:text-[clamp(1.75rem,3.5vw,3.5rem)]">
            {content.headline.map((part) => (
              <span key={part.text} className="block whitespace-nowrap">
                {part.text.split(" ").map((word, index, all) => (
                  <Fragment key={`${word}-${index}`}>
                    <span className="inline-block overflow-hidden pb-[0.1em] align-top">
                      <span
                        data-hero-word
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
          </h1>
        </div>

        <div className="mx-auto my-4 flex min-h-0 w-full max-w-7xl flex-1 px-5 sm:my-5 sm:px-8 lg:px-12 motion-reduce:min-h-[45svh]">
          <div ref={slot} className="w-full" />
        </div>

        <div
          data-hero-foot
          data-hero-content
          className="invisible relative z-10 mx-auto w-full max-w-7xl px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8 sm:pb-8 lg:px-12"
        >
          <p
            data-hero-fade
            className="w-full text-base font-medium leading-relaxed text-graphite sm:text-lg lg:text-xl [@media(max-height:700px)]:hidden"
          >
            {content.body}
          </p>
        </div>

        {/* About Section Overlay */}
        <div
          ref={panel}
          data-about-panel
          data-on="false"
          className="absolute inset-0 z-10 data-[on=false]:invisible motion-reduce:relative motion-reduce:inset-auto motion-reduce:bg-charcoal motion-reduce:py-16"
        >
          <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[160px] sm:px-8 sm:pb-10 lg:px-12 lg:pb-12 lg:pt-[180px] motion-reduce:pb-0 motion-reduce:pt-0">
            
            {/* Grid container set to items-stretch so columns share height */}
            <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-16">
              
              {/* Left Column: Founder Image stretches to full height */}
              <div className="lg:col-span-5 flex flex-col">
                <div 
                  data-about-item
                  className="relative w-full h-full min-h-[400px] overflow-hidden rounded-[1.5rem] border border-paper/10 bg-charcoal/50"
                >
                  <Image
                    src={content.about.founderImage}
                    alt="Founder of Huxley Advisory"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>

              {/* Right Column: Text pushes content, CTA stays at bottom */}
              <div className="lg:col-span-7 flex flex-col justify-between h-full">
                
                {/* Top Content Area */}
                <div>
                  <h2 className="font-display text-[clamp(2rem,3.5vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-paper">
                    Done the job, <span className="text-sage">not just advised on it.</span>
                  </h2>
                  
                  <div className="mt-6 flex flex-col gap-4">
                    {content.about.paragraphs.map((paragraph) => (
                      <div key={paragraph} data-about-item>
                        <p className="text-base font-medium leading-relaxed text-paper/80 sm:text-lg xl:text-xl">
                          {paragraph}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div 
                    data-about-item
                    className="mt-6 inline-flex flex-col rounded-2xl border border-paper/10 bg-paper/[0.03] p-5 backdrop-blur-sm"
                  >
                    <p className="text-base font-bold text-paper">
                      {content.about.founderName}
                    </p>
                    <p className="mt-1 text-sm font-medium text-paper/70">
                      {content.about.founderRoles}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-sage">
                      {content.about.location}
                    </p>
                  </div>
                </div>

                {/* Bottom CTA Area pushed to the bottom by justify-between */}
                <div
                  data-about-item
                  className="mt-8 flex flex-col gap-3 border-t border-paper/10 pt-6 sm:flex-row sm:gap-4"
                >
                  {content.about.ctas.map((cta) => (
                    <Cta key={cta.label} label={cta.label} href={cta.href} variant={cta.variant} />
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}