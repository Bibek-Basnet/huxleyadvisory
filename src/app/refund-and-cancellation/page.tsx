import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Refund and Cancellation",
  description:
    "How cancellations, changes and refunds work for Huxley Advisory fractional leadership and impact measurement engagements in New Zealand.",
  alternates: { canonical: "/refund-and-cancellation" },
};

// Fill these in with the client's real details before launch.
const COMPANY = "Huxley Advisory Limited"; // confirm exact registered name
const EMAIL = "hello@huxleyadvisory.co.nz"; // confirm contact email
const ADDRESS = "[Registered business address], New Zealand";
const NOTICE_DAYS = "30"; // keep the same as the Terms and Conditions
const MEETING_HOURS = "24"; // notice needed to reschedule a meeting
const REFUND_DAYS = "10"; // working days to process an agreed refund

export default function RefundAndCancellationPage() {
  return (
    <LegalPage
      title="Refund and Cancellation"
      updated="29 November 2026"
      intro="We want you to feel confident working with us. This page explains what happens if you need to change plans, cancel, or ask for a refund. It forms part of our Terms and Conditions."
    >
      <LegalSection heading="The short version">
        <ul>
          <li>An enquiry or first conversation is free and carries no obligation.</li>
          <li>If you cancel before we start work, you get back what you have paid for work we have not begun.</li>
          <li>If you cancel after we start, you pay for the work done and agreed expenses to that point, and we hand over what we have completed.</li>
          <li>If we get something wrong, we will fix it first. If we cannot, we will talk with you about a fair refund.</li>
        </ul>
        <p>
          The details below apply unless your written Engagement says
          something different. If it does, the Engagement wins for that piece
          of work.
        </p>
      </LegalSection>

      <LegalSection heading="Enquiries and first conversations">
        <p>
          Getting in touch, or having an initial conversation about a
          Fractional or Impact engagement, costs nothing and does not commit
          either of us to anything. A contract only starts when we have both
          agreed an Engagement in writing.
        </p>
      </LegalSection>

      <LegalSection heading="Cancelling before work starts">
        <p>
          If you decide not to go ahead after agreeing an Engagement but
          before we have started work, tell us in writing and we will refund
          any amount you have paid in advance, less any agreed expenses we
          have already committed to on your behalf.
        </p>
      </LegalSection>

      <LegalSection heading="Cancelling once work has started">
        <p>How this works depends on the kind of Engagement.</p>
        <ul>
          <li>
            <strong>Fixed-scope projects</strong>, such as a strategic plan or
            an SROI study. You pay for the work completed up to the date you
            cancel, based on the fees in the Engagement, plus agreed expenses.
            If you have paid more than that amount, we refund the difference.
            If you have paid less, we invoice the balance. We then hand over
            the work completed to that point.
          </li>
          <li>
            <strong>Ongoing or retainer work</strong>, such as a part-time
            senior leader. Either of us can end it by giving {NOTICE_DAYS}{" "}
            days&rsquo; written notice, as set out in our Terms and Conditions.
            You pay for the services up to the end of the notice period.
            Fees for a period that has already started are not refunded, but
            if we end the arrangement early for our own reasons, we refund the
            unused part of any fees you have paid in advance.
          </li>
        </ul>
        <p>
          Either of us can also end an Engagement sooner where the other
          seriously breaches the terms, as set out in the Terms and Conditions.
        </p>
      </LegalSection>

      <LegalSection heading="Rescheduling meetings">
        <p>
          Things come up. Please give us at least {MEETING_HOURS} hours&rsquo;
          notice if you need to move a scheduled meeting or workshop and we
          will find another time at no charge. If you cancel or move it with
          less notice, or do not attend, we may charge for the time we
          reserved, and for any non-refundable costs we have already incurred,
          such as venue or travel bookings. We will always tell you before we
          do.
        </p>
        <p>
          The same courtesy applies to us. If we need to reschedule, we will
          give you as much notice as we can and will not charge you for it.
        </p>
      </LegalSection>

      <LegalSection heading="Changing the scope or timing">
        <p>
          You can ask to change what an Engagement covers or when it happens.
          We will tell you how it affects cost and timing, and make the change
          once you agree in writing. Email is fine. If we both agree to pause
          the work, we will record the restart date and any impact on fees.
        </p>
      </LegalSection>

      <LegalSection heading="When you may be entitled to a refund">
        <p>We will refund fees, in full or in part, where:</p>
        <ul>
          <li>you cancel before work starts, as described above;</li>
          <li>we cannot deliver what the Engagement promised, and we have not been able to put that right within a reasonable time after you tell us;</li>
          <li>we end an ongoing Engagement early for our own reasons and you have paid for a period we will not deliver; or</li>
          <li>you have been charged by mistake or overcharged.</li>
        </ul>
        <p>
          A refund for a problem with our work is based on how much of the
          agreed service we did not deliver or delivered poorly. Where we
          deliver the agreed work with reasonable care and skill, we do not
          refund because the results are not what you hoped for. Impact
          measurement and forecasts rely on assumptions and information from
          many sources, as explained in our Terms and Conditions.
        </p>
      </LegalSection>

      <LegalSection heading="If something is not right">
        <p>
          If you are unhappy with our work, please tell us as soon as you can,
          ideally within 14 days of receiving it, so we can look into it. In
          most cases the best outcome is that we put it right, and we will
          revise or redo the affected work at no extra charge. If we cannot
          resolve it that way, we will discuss a fair partial or full refund
          with you.
        </p>
      </LegalSection>

      <LegalSection heading="How to ask for a cancellation or refund">
        <ol className="list-decimal space-y-2 pl-6">
          <li>
            Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with your name, your
            organisation, the Engagement concerned, and what you would like us
            to do.
          </li>
          <li>We will acknowledge your message within one business day.</li>
          <li>
            We will confirm in writing what is owed either way, and explain
            how we calculated it.
          </li>
          <li>
            Where a refund is due, we will pay it within {REFUND_DAYS} working
            days of agreeing the amount, to the same account or card you paid
            from unless you ask us to use another.
          </li>
        </ol>
      </LegalSection>

      <LegalSection heading="What is not refundable">
        <ul>
          <li>Work that has already been completed and delivered, apart from where it was not delivered with reasonable care and skill.</li>
          <li>Agreed third-party costs we have already paid on your behalf and cannot recover.</li>
          <li>Fees for a retainer period that has already started, except as described above.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="GST and payment fees">
        <p>
          Refunds include any GST you paid on the refunded amount. Where a
          payment provider charges a fee that we cannot recover, we will tell
          you before we deduct it.
        </p>
      </LegalSection>

      <LegalSection heading="Your legal rights">
        <p>
          Nothing on this page limits any rights you have under New Zealand
          law that cannot be excluded. If those rights give you more than this
          policy does, you keep them.
        </p>
        <p>
          For the rest of how we work together, see our{" "}
          <Link href="/terms-and-conditions">Terms and Conditions</Link>. For
          how we handle your personal information, see our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          We may update this policy from time to time. The &ldquo;last
          updated&rdquo; date at the top shows when. An Engagement agreed
          before a change keeps the policy that applied when it was agreed,
          unless both of us agree otherwise.
        </p>
      </LegalSection>

      <LegalSection heading="Contact us">
        <p>
          {COMPANY}
          <br />
          {ADDRESS}
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}