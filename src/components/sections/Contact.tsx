"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Check } from "@phosphor-icons/react";
import { gsap, useGSAP } from "@/lib/gsap";

const content = {
  headingStart: "Let’s have a",
  headingAccent: "chat.",
  intro:
    "Tell us what’s going on in your business. We’ll get back to you within one business day.",
  details: [
    {
      label: "Email",
      value: "hello@huxleyadvisory.com",
      href: "mailto:hello@huxleyadvisory.com",
      hideOnMobile: false,
    },
    {
      label: "Phone",
      value: "+64 00 000 0000",
      href: "tel:+64000000000",
      hideOnMobile: false,
    },
    {
      label: "Based in",
      value: "New Zealand",
      href: "",
      hideOnMobile: true,
    },
    {
      label: "Reply time",
      value: "Within one business day",
      href: "",
      hideOnMobile: true,
    },
  ],
  next: {
    heading: "What happens next",
    steps: [
      {
        title: "We reply within one business day.",
        text: "A real person reads your message and gets back to you.",
      },
      {
        title: "We have a short chat.",
        text: "A conversation about what is going on in your business.",
      },
      {
        title: "We say if we are the right fit.",
        text: "If we are not, we will say so and point you to someone who is.",
      },
    ],
  },
  form: {
    note: "All fields are required unless marked optional.",
    services: [
      {
        title: "A strategic plan",
        text: "A short, practical plan your whole team understands.",
      },
      {
        title: "A part-time senior leader",
        text: "An experienced GM or operations lead, a few days a week.",
      },
      {
        title: "Both",
        text: "We write the plan, then stay on to lead it.",
      },
      {
        title: "Not sure yet",
        text: "Tell us what is going on and we will help you choose.",
      },
    ],
    messageMax: 1500,
    privacy: { label: "Privacy Policy", href: "/privacy-policy" },
    terms: { label: "Terms and Conditions", href: "/terms-and-conditions" },
  },
} as const;

type Values = {
  name: string;
  email: string;
  phone: string;
  organisation: string;
  service: string;
  message: string;
  website: string;
  consent: boolean;
};

type FieldName = "name" | "email" | "service" | "message" | "consent";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "error";

const initialValues: Values = {
  name: "",
  email: "",
  phone: "",
  organisation: "",
  service: "",
  message: "",
  website: "",
  consent: false,
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!values.service) errors.service = "Please choose one option.";
  if (values.message.trim().length < 10)
    errors.message = "Please tell us a little about your business.";
  if (!values.consent) errors.consent = "Please tick the box to continue.";
  return errors;
}

function pick<T extends Element = HTMLElement>(
  selector: string,
  scope: Element | null | undefined,
): T[] {
  return scope ? Array.from(scope.querySelectorAll<T>(selector)) : [];
}

// Changed background to bg-white for the inputs to contrast against the card
const control =
  "w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-base font-medium text-ink placeholder:text-stone transition-colors duration-200 hover:border-ink/40 focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-[invalid=true]:border-red-700";

const linkStyle =
  "font-semibold text-ink underline decoration-ink/30 decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-moss focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

type FieldShellProps = {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
};

function FieldShell({ id, label, optional, error, className, children }: FieldShellProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-baseline justify-between gap-3 text-sm font-semibold text-ink"
      >
        <span>{label}</span>
        {optional ? <span className="font-normal text-stone">Optional</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const refs = useRef<Partial<Record<FieldName, HTMLElement | null>>>({});
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const headingWords = [
    ...content.headingStart.split(" ").map((word) => ({ word, accent: false })),
    { word: content.headingAccent, accent: true },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-contact-content]", { visibility: "visible" });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
          })
          .from(pick("[data-word]", root.current), {
            yPercent: 115,
            duration: 1.1,
            stagger: 0.08,
          })
          .from(
            pick("[data-contact-item]", root.current),
            {
              y: 28,
              opacity: 0,
              duration: 0.9,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            0.3,
          )
          .from(
            "[data-contact-card]",
            { y: 60, opacity: 0, duration: 1.1, clearProps: "transform,opacity" },
            0.25,
          );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-contact-content]", { visibility: "visible" });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    if (status !== "success") return;
    const node = success.current;
    if (!node) return;

    node.focus({ preventScroll: true });

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        node,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power4.out",
          clearProps: "transform,opacity",
        },
      );
    }
  }, [status]);

  const setFieldError = (field: FieldName, message?: string) => {
    setErrors((current) => {
      const next = { ...current };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const update = <K extends keyof Values>(field: K, value: Values[K]) => {
    const next = { ...values, [field]: value } as Values;
    setValues(next);

    if (field in errors) {
      setFieldError(field as FieldName, validate(next)[field as FieldName]);
    }
  };

  const onBlur = (field: "name" | "email" | "message") => {
    if (!values[field].trim()) return;
    setFieldError(field, validate(values)[field]);
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const found = validate(values);
    setErrors(found);

    const firstInvalid = (Object.keys(found) as FieldName[])[0];
    if (firstInvalid) {
      refs.current[firstInvalid]?.focus();
      return;
    }

    setStatus("sending");
    setServerError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Something went wrong.");
      }

      setStatus("success");
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Something went wrong.",
      );
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setServerError("");
    setStatus("idle");
  };

  const firstName = values.name.trim().split(" ")[0];
  const sending = status === "sending";

  return (
    // Section background changed to bg-paper (off-white/greyish)
    <section
      id="contact"
      ref={root}
      className="bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-x-16 lg:px-12">
        
        {/* Left Column */}
        <div
          data-contact-content
          className="invisible flex flex-col justify-between gap-10 lg:col-span-5"
        >
          <div>
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-ink">
              {headingWords.map(({ word, accent }, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="inline-block overflow-hidden pb-[0.1em] align-top">
                    <span
                      data-word
                      className={`inline-block ${accent ? "text-moss" : ""}`}
                    >
                      {word}
                    </span>
                  </span>
                  {index < headingWords.length - 1 ? " " : null}
                </Fragment>
              ))}
            </h2>

            <p
              data-contact-item
              className="mt-5 max-w-md text-base font-normal leading-relaxed text-graphite lg:text-lg"
            >
              {content.intro}
            </p>

            <dl
              data-contact-item
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10"
            >
              {content.details
                .filter((detail) => detail.value)
                .map((detail) => (
                  <div
                    key={detail.label}
                    className={detail.hideOnMobile ? "max-sm:hidden" : ""}
                  >
                    <dt className="text-sm font-semibold text-moss">{detail.label}</dt>
                    <dd className="mt-1 text-lg font-semibold text-ink">
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="break-words underline decoration-ink/30 decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-moss focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        detail.value
                      )}
                    </dd>
                  </div>
                ))}
            </dl>
          </div>

          <div data-contact-item className="hidden sm:block">
            <h3 className="font-display text-xl font-bold tracking-tight text-ink">
              {content.next.heading}
            </h3>
            <ol className="mt-5 flex flex-col gap-5">
              {content.next.steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-3">
                  <span className="text-base font-semibold text-moss">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-ink">{step.title}</p>
                    <p className="mt-1 text-base font-normal leading-relaxed text-graphite">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Right Column - Form */}
        <div
          data-contact-card
          data-contact-content
          className="invisible flex h-full flex-col rounded-[1.5rem] border border-ink/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 lg:p-8"
        >
          {status === "success" ? (
            <div
              ref={success}
              tabIndex={-1}
              role="status"
              className="flex min-h-[20rem] flex-1 flex-col justify-center focus:outline-none"
            >
              <h3 className="font-display text-3xl font-bold tracking-tight text-ink lg:text-4xl">
                Thank you{firstName ? `, ${firstName}` : ""}.
              </h3>
              <p className="mt-4 max-w-md text-base font-normal leading-relaxed text-graphite lg:text-lg">
                We have your message and will get back to you within one business day.
              </p>
              <button
                type="button"
                onClick={reset}
                className={`mt-8 w-fit text-base ${linkStyle}`}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-1 flex-col">
              
              <div className="grid gap-4 sm:grid-cols-2">
                <FieldShell id="contact-name" label="Name" error={errors.name}>
                  <input
                    ref={(node) => {
                      refs.current.name = node;
                    }}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(event) => update("name", event.target.value)}
                    onBlur={() => onBlur("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={control}
                  />
                </FieldShell>

                <FieldShell id="contact-email" label="Email" error={errors.email}>
                  <input
                    ref={(node) => {
                      refs.current.email = node;
                    }}
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={(event) => update("email", event.target.value)}
                    onBlur={() => onBlur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={control}
                  />
                </FieldShell>

                <FieldShell id="contact-phone" label="Phone" optional>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Best number to reach you"
                    value={values.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    className={control}
                  />
                </FieldShell>

                <FieldShell id="contact-organisation" label="Organisation" optional>
                  <input
                    id="contact-organisation"
                    name="organisation"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your company or organisation"
                    value={values.organisation}
                    onChange={(event) => update("organisation", event.target.value)}
                    className={control}
                  />
                </FieldShell>
              </div>

              <fieldset
                className="mt-4"
                aria-describedby={errors.service ? "contact-service-error" : undefined}
              >
                <legend className="mb-2 text-sm font-semibold text-ink">
                  What are you after?
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {content.form.services.map((option, index) => {
                    const selected = values.service === option.title;
                    return (
                      <label key={option.title} className="relative block cursor-pointer">
                        <input
                          ref={
                            index === 0
                              ? (node) => {
                                  refs.current.service = node;
                                }
                              : undefined
                          }
                          type="radio"
                          name="service"
                          value={option.title}
                          checked={selected}
                          onChange={() => update("service", option.title)}
                          className="peer sr-only"
                        />
                        <span
                          className={`flex h-full flex-col gap-0.5 rounded-xl border p-3.5 transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent ${
                            selected
                              ? "border-accent bg-accent"
                              : "border-ink/20 bg-paper/50 hover:border-ink/40 hover:bg-paper"
                          }`}
                        >
                          <span
                            className={`text-base font-semibold ${
                              selected ? "text-paper" : "text-ink"
                            }`}
                          >
                            {option.title}
                          </span>
                          <span
                            className={`text-[15px] font-normal leading-snug ${
                              selected ? "text-paper/80" : "text-graphite"
                            }`}
                          >
                            {option.text}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.service ? (
                  <p
                    id="contact-service-error"
                    className="mt-2 text-sm font-semibold text-red-700"
                  >
                    {errors.service}
                  </p>
                ) : null}
              </fieldset>

              <div className="mt-4 flex flex-1 flex-col">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 text-sm font-semibold text-ink"
                >
                  Tell us about your business
                </label>
                <textarea
                  ref={(node) => {
                    refs.current.message = node;
                  }}
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={content.form.messageMax}
                  placeholder="A few lines about your business and what you hope to achieve."
                  value={values.message}
                  onChange={(event) => update("message", event.target.value)}
                  onBlur={() => onBlur("message")}
                  onKeyDown={(event) => {
                    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                      event.preventDefault();
                      event.currentTarget.form?.requestSubmit();
                    }
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`${control} min-h-28 flex-1 resize-none`}
                />
                <div className="mt-1 flex items-start justify-between gap-4">
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="text-sm font-semibold text-red-700"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                  <p className="ml-auto text-sm font-normal text-stone">
                    {values.message.length} / {content.form.messageMax}
                  </p>
                </div>
              </div>

              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(event) => update("website", event.target.value)}
                />
              </div>

              <div className="mt-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    ref={(node) => {
                      refs.current.consent = node;
                    }}
                    type="checkbox"
                    name="consent"
                    checked={values.consent}
                    onChange={(event) => update("consent", event.target.checked)}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "contact-consent-error" : undefined}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 bg-white text-paper transition-colors duration-200 peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100 ${
                      errors.consent ? "border-red-700" : "border-ink/30"
                    }`}
                  >
                    <Check size={14} weight="bold" />
                  </span>
                  <span className="text-base font-normal leading-snug text-graphite">
                    I have read and agree to the{" "}
                    <Link
                      href={content.form.privacy.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkStyle}
                    >
                      {content.form.privacy.label}
                    </Link>{" "}
                    and{" "}
                    <Link
                      href={content.form.terms.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkStyle}
                    >
                      {content.form.terms.label}
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent ? (
                  <p
                    id="contact-consent-error"
                    className="mt-2 pl-9 text-sm font-semibold text-red-700"
                  >
                    {errors.consent}
                  </p>
                ) : null}
              </div>

              {status === "error" ? (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-700 bg-white p-4 text-base font-semibold text-red-700"
                >
                  {serverError} Please try again, or email us at{" "}
                  <a
                    href="mailto:hello@huxleyadvisory.com"
                    className="underline underline-offset-4"
                  >
                    hello@huxleyadvisory.com
                  </a>
                  .
                </p>
              ) : null}

              <div className="mt-5">
                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center rounded-full bg-accent px-9 py-4 text-base font-semibold text-paper transition-colors duration-300 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {sending ? "Sending" : "Send message"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}