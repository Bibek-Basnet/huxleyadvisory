"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";

const links = [
  { label: "Services", href: "/#twoways" }, // Updated to match the section ID
  { label: "How it works", href: "/#method" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 8);
  });

  useEffect(() => {
    const root = document.documentElement;
    if (open) root.classList.add("overflow-hidden");
    else root.classList.remove("overflow-hidden");
    return () => root.classList.remove("overflow-hidden");
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    query.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      query.removeEventListener("change", onChange);
    };
  }, []);

  const closeMenu = () => setOpen(false);
  const isActive = (href: string) => !href.includes("#") && pathname === href;

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMenu();
    if (href.includes("#")) {
      e.preventDefault();
      const targetId = href.replace("/#", "");
      
      if (pathname === "/") {
        const element = document.getElementById(targetId);
        if (element) {
          // Added a small delay to let the mobile menu close before scrolling
          setTimeout(() => {
            const yOffset = -80; // Adjust this if your navbar height changes
            const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
          }, 100);
        }
      } else {
        router.push(href);
      }
    }
  };

  const dark = scrolled || open;

  const headerSurface =
    scrolled && !open 
      ? "bg-charcoal/70 backdrop-blur-xl border-b border-white/10 shadow-sm" 
      : "bg-paper border-b border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.02)]";

  const baseText = dark ? "text-paper" : "text-ink";
  const focusRing = dark ? "focus-visible:outline-sage" : "focus-visible:outline-accent";
  const underline = dark ? "after:bg-sage" : "after:bg-accent";

  return (
    <>
      <motion.header
        initial={{ y: "-100%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.6, ease }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${headerSurface}`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-24 lg:px-12">
          <Link
            href="/"
            onClick={closeMenu}
            className={`font-display text-2xl font-bold tracking-tight transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 lg:text-[30px] ${baseText} ${focusRing}`}
          >
            Huxley Advisory
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {links.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleAnchorClick(e, link.href)}
                      aria-current={active ? "page" : undefined}
                      className={`relative block py-1 text-base font-semibold transition-colors duration-500 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:after:scale-x-100 motion-reduce:after:transition-none xl:text-[18px] ${baseText} ${underline} ${focusRing} ${
                        active ? "after:scale-x-100" : "after:scale-x-0"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`-mr-3 flex h-12 w-12 items-center justify-center transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden ${baseText} ${focusRing}`}
          >
            <span className="relative block h-3.5 w-7">
              <motion.span
                animate={{ y: open ? 6 : 0, rotate: open ? 45 : 0 }}
                transition={{ duration: 0.4, ease }}
                className="absolute left-0 top-0 block h-0.5 w-full rounded-full bg-current"
              />
              <motion.span
                animate={{ y: open ? -6 : 0, rotate: open ? -45 : 0 }}
                transition={{ duration: 0.4, ease }}
                className="absolute bottom-0 left-0 block h-0.5 w-full rounded-full bg-current"
              />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease }}
            className="fixed inset-0 z-40 flex h-dvh flex-col overflow-y-auto overscroll-contain bg-charcoal px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[88px] sm:px-10 lg:hidden"
          >
            <nav aria-label="Mobile" className="my-auto w-full py-6">
              <ul className="flex flex-col gap-2">
                {links.map((link, index) => {
                  const active = isActive(link.href);
                  return (
                    <li key={link.href} className="overflow-hidden">
                      <motion.span
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.8, ease, delay: 0.25 + index * 0.06 }}
                        className="block"
                      >
                        <Link
                          href={link.href}
                          onClick={(e) => handleAnchorClick(e, link.href)}
                          aria-current={active ? "page" : undefined}
                          className={`block py-3 font-display text-[clamp(2rem,9.5vw,3.5rem)] font-bold leading-[1.1] tracking-tight transition-colors duration-300 active:text-sage focus-visible:text-sage focus-visible:outline-none ${
                            active ? "text-sage" : "text-paper"
                          }`}
                        >
                          {link.label}
                        </Link>
                      </motion.span>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}