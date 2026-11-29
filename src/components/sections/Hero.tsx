"use client";

import { Fragment, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { EnvelopeSimple, LinkedinLogo, InstagramLogo, FacebookLogo } from "@phosphor-icons/react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const content = {
  headline: [
    { text: "A clear plan, a senior leader", accent: false },
    { text: "or both.", accent: true },
  ],
  body: "We write practical strategic plans and provide experienced leaders part-time for NZ businesses. Take one, or combine them.No templated frameworks, just senior operators who have run the functions they now lead.",
  image: { src: "/images/hero.jpg", alt: "" },
  about: {
    heading: "Senior-led, accountable for outcomes.",
    paragraphs: [
      {
        lead: "The objection.",
        text: "Huxley Advisory was founded on a simple premise: organisations don’t need more advice - they need senior people in the room, accountable for outcomes. So that’s the firm we built.",
      },
      {
        lead: "Senior-led, always.",
        text: "Every engagement is delivered by operators who have run the functions they now lead for clients - across entertainment, retail, wellness, skincare and the not-for-profit sector. No juniors learning on your budget.",
      },
    ],
    ctas: [
      {
        label: "Book a Fractional conversation",
        href: "/#contact",
        variant: "solid",
      },
      {
        label: "Talk Impact measurement",
        href: "/#contact",
        variant: "outline",
      },
    ],
    stats: [
      { display: "2024", from: 2000, to: 2024, suffix: "", label: "Founded" },
      { display: "2", from: 0, to: 2, suffix: "", label: "Countries" },
      { display: "46", from: 0, to: 46, suffix: "", label: "Engagements delivered" },
      { display: "100%", from: 0, to: 100, suffix: "%", label: "Senior-led, always" },
    ],
    socials: [
      { label: "Email", href: "mailto:hello@huxleyadvisory.com", icon: EnvelopeSimple },
      { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedinLogo },
      { label: "Instagram", href: "https://instagram.com", icon: InstagramLogo },
      { label: "Facebook", href: "https://facebook.com", icon: FacebookLogo },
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
          )
          .fromTo(
            "[data-about-stat]",
            { y: 40, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, ease: "none", duration: 0.07, stagger: 0.03 },
            0.47,
          )
          .fromTo(
            "[data-about-social]",
            { y: 20, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, ease: "none", duration: 0.07 },
            0.52,
          );

        const counters: HTMLElement[] = root.current
          ? Array.from(
              root.current.querySelectorAll<HTMLElement>("[data-about-count]"),
            )
          : [];

        counters.forEach((el) => {
          const from = Number(el.dataset.from);
          const to = Number(el.dataset.to);
          const suffix = el.dataset.suffix ?? "";
          const state = { value: from };

          zoom.fromTo(
            state,
            { value: from },
            {
              value: to,
              ease: "none",
              duration: 0.12,
              onUpdate: () => {
                el.textContent = `${Math.round(state.value)}${suffix}`;
              },
            },
            0.47,
          );
        });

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

        {/* Sophisticated About Section Overlay */}
        <div
          ref={panel}
          data-about-panel
          data-on="false"
          className="absolute inset-0 z-10 data-[on=false]:invisible motion-reduce:relative motion-reduce:inset-auto motion-reduce:bg-charcoal motion-reduce:py-16"
        >
          <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[140px] sm:px-8 sm:pb-10 lg:px-12 lg:pb-12 lg:pt-[160px] motion-reduce:pb-0 motion-reduce:pt-0">
            
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
              
              {/* Left Side: Text & CTAs stacked */}
              <div className="flex flex-col lg:col-span-7 h-full">
                <h2 className="font-display text-[clamp(2rem,3.5vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-paper">
                  Senior-led, <span className="text-sage">accountable for outcomes.</span>
                </h2>

                <div className="mt-8 flex flex-col gap-6">
                  {content.about.paragraphs.map((paragraph) => (
                    <div
                      key={paragraph.text}
                      data-about-item
                      className="flex flex-col gap-2"
                    >
                      {paragraph.lead && (
                        <span className="text-sm font-bold uppercase tracking-widest text-sage">
                          {paragraph.lead}
                        </span>
                      )}
                      <p className="text-lg font-medium leading-relaxed text-paper/80 xl:text-xl">
                        {paragraph.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  data-about-item
                  className="mt-10 flex flex-col gap-3 border-t border-paper/10 pt-8 sm:flex-row sm:gap-4 xl:mt-12"
                >
                  {content.about.ctas.map((cta) => (
                    <Cta key={cta.label} label={cta.label} href={cta.href} variant={cta.variant} />
                  ))}
                </div>
              </div>

              {/* Right Side: Stat Cards Grid & Socials (Hidden on Mobile) */}
              <div className="hidden lg:flex lg:col-span-5 flex-col justify-start pt-2 lg:pt-4">
                <div className="grid grid-cols-2 gap-4">
                  {content.about.stats.map((stat) => (
                    <div
                      key={stat.label}
                      data-about-stat
                      className="flex flex-col-reverse justify-between rounded-2xl border border-paper/10 bg-paper/[0.03] p-6 backdrop-blur-sm xl:p-8"
                    >
                      <dt className="mt-3 text-xs font-bold uppercase tracking-widest text-paper/60">
                        {stat.label}
                      </dt>
                      <dd
                        data-about-count
                        data-from={stat.from}
                        data-to={stat.to}
                        data-suffix={stat.suffix}
                        className="font-display text-4xl font-bold leading-none tracking-tight text-paper xl:text-5xl"
                      >
                        {stat.display}
                      </dd>
                    </div>
                  ))}
                </div>

                {/* Social Icons block */}
                <div
                  data-about-social
                  className="mt-10 flex flex-col gap-4 border-t border-paper/10 pt-8"
                >
                  <p className="text-sm font-semibold uppercase tracking-widest text-paper/60">
                    Follow us on:
                  </p>
                  <div className="flex items-center gap-4">
                    {content.about.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target={social.href.startsWith("http") ? "_blank" : undefined}
                        rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        aria-label={social.label}
                        className="group flex h-12 w-12 items-center justify-center rounded-full border-2 border-paper/20 text-paper transition-all duration-300 hover:border-sage hover:bg-sage hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
                      >
                        <social.icon size={24} weight="bold" className="transition-transform duration-300 group-hover:scale-110" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}