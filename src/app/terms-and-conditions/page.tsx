import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "The terms that apply when you use the Huxley Advisory website or engage us for fractional leadership or impact measurement services in New Zealand.",
  alternates: { canonical: "/terms-and-conditions" },
};

// Fill these in with the client's real details before launch.
const COMPANY = "Huxley Advisory Limited"; // confirm exact registered name
const EMAIL = "hello@huxleyadvisory.co.nz"; // confirm contact email
const ADDRESS = "[Registered business address], New Zealand";
const PAYMENT_DAYS = "14"; // confirm payment terms (days from invoice date)
const NOTICE_DAYS = "30"; // confirm notice period for ending ongoing work

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      updated="29 November 2026"
      intro="These terms explain the ground rules for using our website and for working with us. We have tried to keep them clear and fair. By using the site or engaging us, you agree to them."
    >
      <LegalSection heading="Who we are">
        <p>
          This website and our services are provided by {COMPANY}
          (&ldquo;Huxley Advisory&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
          Our address is {ADDRESS}. You can reach us at{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
        <p>
          &ldquo;You&rdquo; means the person or organisation using the site or
          engaging us.
        </p>
      </LegalSection>

      <LegalSection heading="Using this website">
        <p>
          The website is here to give you information about us and to let you
          get in touch. You agree to use it lawfully, and not to:
        </p>
        <ul>
          <li>interfere with, damage or try to break into the site or its security;</li>
          <li>copy or scrape the site in bulk or by automated means without our permission;</li>
          <li>send us anything unlawful, misleading or harmful; or</li>
          <li>pretend to be someone else when you contact us.</li>
        </ul>
        <p>
          We work to keep the information on the site accurate and up to date,
          but it is general in nature. It is not a substitute for advice
          tailored to your situation, and we may change or remove content at
          any time.
        </p>
      </LegalSection>

      <LegalSection heading="Our services">
        <p>
          We provide fractional senior leadership, strategic planning, and
          impact measurement, including SROI (social return on investment).
          What we will do for you, how long it will take, and what it will cost
          is set out in a proposal, statement of work or engagement letter
          that we agree with you in writing (the &ldquo;Engagement&rdquo;).
        </p>
        <p>
          If anything in an Engagement conflicts with these terms, the
          Engagement wins for that piece of work. Anything not covered by the
          Engagement is covered by these terms.
        </p>
        <p>
          An enquiry through the website or a first conversation with us does
          not create a contract. A contract only starts when both of us have
          agreed an Engagement in writing.
        </p>
      </LegalSection>

      <LegalSection heading="What we need from you">
        <p>To do good work, we need you to:</p>
        <ul>
          <li>give us accurate and complete information, and tell us promptly if anything changes;</li>
          <li>give us timely access to the people, data and systems we reasonably need;</li>
          <li>make decisions and give feedback in a reasonable time; and</li>
          <li>have the right to share any information or material you give us.</li>
        </ul>
        <p>
          If delays or missing information on your side affect timing or cost,
          we will tell you and discuss how to handle it.
        </p>
      </LegalSection>

      <LegalSection heading="Fees and payment">
        <ul>
          <li>Our fees are set out in the Engagement. Unless it says otherwise, all prices are in New Zealand dollars and exclude GST.</li>
          <li>GST (currently 15%) is added where it applies.</li>
          <li>We will invoice as set out in the Engagement. Invoices are due within {PAYMENT_DAYS} days of the invoice date unless the Engagement says otherwise.</li>
          <li>Agreed out-of-pocket expenses, such as travel, are charged in addition and passed on at cost.</li>
          <li>If an invoice is overdue, we may pause work after giving you notice, and we may charge reasonable interest and the reasonable costs of collecting what you owe.</li>
          <li>If you think an invoice is wrong, please tell us within 7 days of receiving it so we can sort it out promptly. Pay any part that is not in dispute on time.</li>
        </ul>
        <p>
          Our{" "}
          <Link href="/refund-and-cancellation">
            Refund and Cancellation policy
          </Link>{" "}
          covers cancellations, changes and refunds, and forms part of these
          terms.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to the scope of work">
        <p>
          If you ask for work outside the agreed scope, we will tell you how it
          affects the timeline and fees, and we will only go ahead once you
          agree in writing. Email is fine.
        </p>
      </LegalSection>

      <LegalSection heading="Confidentiality">
        <p>
          We will keep confidential the non-public information you share with
          us, use it only to deliver our services, and only share it with
          people who need it and who are bound to keep it confidential. The
          same goes for you and our confidential information, such as our
          methods, pricing and proposals.
        </p>
        <p>
          This does not apply to information that is already public, that you
          or we obtain from someone else lawfully, or that we are required to
          disclose by law.
        </p>
      </LegalSection>

      <LegalSection heading="Intellectual property">
        <ul>
          <li>
            <strong>Our materials.</strong> The website, its design and
            content, and the tools, frameworks, templates and methods we bring
            to our work (including our approach to SROI) remain ours. We give
            you a non-exclusive licence to use any of these that are included
            in what we deliver, for your own internal purposes.
          </li>
          <li>
            <strong>Your materials.</strong> You keep ownership of the
            information and materials you give us, and you let us use them to
            deliver the services.
          </li>
          <li>
            <strong>Deliverables.</strong> Unless the Engagement says
            otherwise, once you have paid in full you own the final reports and
            documents we create specifically for you. You may use them for
            your organisation&rsquo;s purposes, but not resell them or present
            them as a service of your own.
          </li>
        </ul>
        <p>
          Unless you tell us otherwise in writing, you agree we may name you as
          a client, and we will not publish your confidential information or
          results without your permission.
        </p>
      </LegalSection>

      <LegalSection heading="Impact measurement and forecasts">
        <p>
          Impact measurement and SROI involve assumptions, estimates and
          judgement, and they rely heavily on information you and others
          provide. We will use reasonable care and professional skill, but we
          cannot guarantee particular outcomes, funding results, or how other
          people will interpret or use our reports. Results and forecasts are
          not promises.
        </p>
      </LegalSection>

      <LegalSection heading="Our responsibility to you">
        <p>
          We will provide our services with reasonable care and skill. Nothing
          in these terms limits any rights you have under New Zealand law that
          cannot be excluded.
        </p>
        <p>
          Our services are provided for business purposes. To the extent the
          law allows, the Consumer Guarantees Act 1986 does not apply to them
          where you are acquiring the services for the purposes of a business,
          and the Fair Trading Act 1986 is excluded only where the law permits
          it and the parties are in trade.
        </p>
        <p>To the extent the law allows:</p>
        <ul>
          <li>we are not liable for indirect or consequential loss, or for loss of profit, revenue, funding, opportunity or goodwill; and</li>
          <li>our total liability to you for any claim arising out of an Engagement is limited to the fees you paid us for that Engagement in the 12 months before the claim arose.</li>
        </ul>
        <p>
          Nothing here excludes or limits liability for fraud, wilful default,
          or anything else the law does not allow us to limit.
        </p>
      </LegalSection>

      <LegalSection heading="Ending an Engagement">
        <ul>
          <li>For ongoing work, either of us may end the Engagement by giving the other {NOTICE_DAYS} days&rsquo; written notice, unless the Engagement says otherwise.</li>
          <li>Either of us may end it immediately by written notice if the other seriously breaches these terms and does not fix the problem within 10 days of being told, or if the other becomes insolvent.</li>
          <li>When an Engagement ends, you pay for work done and agreed expenses up to the end date, and we hand over the work completed to that point.</li>
          <li>Confidentiality, intellectual property, payment and liability terms continue after the Engagement ends.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Events outside our control">
        <p>
          Neither of us is responsible for a delay or failure caused by
          something reasonably outside our control, such as natural disaster,
          illness, outage of essential services, or government action. We will
          tell you as soon as we can and work with you to find a sensible way
          forward.
        </p>
      </LegalSection>

      <LegalSection heading="Your privacy">
        <p>
          How we handle your personal information is explained in our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection heading="Links to other websites">
        <p>
          The site may link to other websites, including those of our clients.
          We do not control them and are not responsible for their content or
          practices.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to these terms">
        <p>
          We may update these terms from time to time. The &ldquo;last
          updated&rdquo; date at the top shows when. Changes to the website
          terms apply from when we post them. For an existing Engagement, the
          terms that applied when it was agreed continue to apply unless both
          of us agree otherwise.
        </p>
      </LegalSection>

      <LegalSection heading="Disputes and governing law">
        <p>
          If something goes wrong, please talk to us first. Most issues can be
          sorted out with a straightforward conversation, and we would much
          rather fix a problem than argue about it. If we cannot resolve it
          together, we are both open to trying mediation before going to
          court.
        </p>
        <p>
          These terms are governed by New Zealand law, and the New Zealand
          courts have jurisdiction over any dispute that arises.
        </p>
      </LegalSection>

      <LegalSection heading="General">
        <ul>
          <li>These terms, together with any Engagement and our Privacy and Refund and Cancellation policies, are the whole agreement between us on their subject.</li>
          <li>If any part is found to be unenforceable, the rest still applies.</li>
          <li>If we do not enforce a right straight away, we have not given it up.</li>
          <li>You may not transfer your rights under an Engagement without our written consent.</li>
          <li>Notices to us should be sent to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</li>
        </ul>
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