import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Huxley Advisory collects, uses, stores and protects your personal information, in line with the New Zealand Privacy Act 2020.",
  alternates: { canonical: "/privacy-policy" },
};

// Fill these in with the client's real details before launch.
const COMPANY = "Huxley Advisory Limited"; // confirm exact registered name
const EMAIL = "hello@huxleyadvisory.co.nz"; // confirm contact email
const ADDRESS = "[Registered business address], New Zealand";

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="29 November 2026"
      intro="We keep this simple. This page explains what personal information we collect when you use our website or get in touch, why we collect it, what we do with it, and what your rights are. We follow the New Zealand Privacy Act 2020."
    >
      <LegalSection heading="Who we are">
        <p>
          This website is run by {COMPANY} (&ldquo;Huxley Advisory&rdquo;,
          &ldquo;we&rdquo;, &ldquo;us&rdquo;). We provide fractional senior
          leadership and impact measurement services, including SROI. Our
          address is {ADDRESS}.
        </p>
        <p>
          If you have any question about this policy or your information,
          email us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </LegalSection>

      <LegalSection heading="What information we collect">
        <p>We collect only what we need. Depending on how you use the site, that may include:</p>
        <ul>
          <li>
            <strong>Information you give us.</strong> When you fill in our
            contact form we collect your name, email address, what you are
            after, and anything you tell us about your business. If you email
            or call us, we keep a record of that conversation.
          </li>
          <li>
            <strong>Information from our work together.</strong> If you
            become a client, we collect the details we need to deliver and
            invoice our services, such as your organisation, role, billing
            details, and the project information you share with us.
          </li>
          <li>
            <strong>Technical information.</strong> When you visit, our
            hosting provider and tools may automatically record things like
            your IP address, browser type, device, the pages you view, and
            the date and time of your visit.
          </li>
          <li>
            <strong>Cookies and similar technologies.</strong> See the
            cookies section below.
          </li>
        </ul>
        <p>
          We do not ask for sensitive information through this website, and we
          ask that you do not send it to us.
        </p>
      </LegalSection>

      <LegalSection heading="Why we collect it and how we use it">
        <ul>
          <li>To reply to your enquiry and arrange a conversation, usually within one business day.</li>
          <li>To provide, manage and invoice our services.</li>
          <li>To keep the website secure, working properly and easy to use.</li>
          <li>To understand, in general terms, how people use the site so we can improve it.</li>
          <li>To meet our legal and tax obligations.</li>
          <li>To contact you about our services, only where you have asked us to or where the law allows. You can opt out at any time.</li>
        </ul>
        <p>
          We will not use your information for a purpose that is unrelated to
          these without telling you first, unless the law allows or requires it.
        </p>
      </LegalSection>

      <LegalSection heading="Who we share it with">
        <p>
          We do not sell your personal information. We only share it where
          needed:
        </p>
        <ul>
          <li>
            <strong>Service providers</strong> who help us run the business,
            such as website hosting, email, form handling, scheduling,
            accounting and analytics providers. They may only use your
            information to provide their service to us.
          </li>
          <li>
            <strong>Professional advisers</strong> such as accountants and
            lawyers, where needed.
          </li>
          <li>
            <strong>Authorities</strong> where the law requires or permits us to, for example in response to a lawful request.
          </li>
          <li>
            <strong>A buyer or successor</strong> if our business is ever sold or restructured, in which case your information would be protected on the same terms.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="Sending information overseas">
        <p>
          Some of our providers store or process information outside New
          Zealand, for example in Australia, the United States or Europe.
          Before we share your information with an overseas provider, we take
          reasonable steps to make sure it will be protected by comparable
          safeguards, as the Privacy Act 2020 requires. If you would like to
          know more about where your information is held, ask us.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>
          Cookies are small files a website saves on your device. We use
          cookies that are strictly needed to make the site work, and, if we
          turn them on, analytics cookies that help us understand how the site
          is used. You can block or delete cookies in your browser settings.
          The site will still work, though some features may not.
        </p>
      </LegalSection>

      <LegalSection heading="How we keep your information safe">
        <p>
          We take reasonable steps to protect your information from loss,
          misuse and unauthorised access. These include secure hosting,
          encrypted connections (HTTPS), restricted access and trusted
          providers. No online system is completely secure, so we cannot
          guarantee absolute security.
        </p>
        <p>
          If a privacy breach happens that is likely to cause you serious
          harm, we will tell you and the Office of the Privacy Commissioner as
          soon as practicable, as the law requires.
        </p>
      </LegalSection>

      <LegalSection heading="How long we keep it">
        <p>
          We keep personal information only for as long as we need it for the
          reasons above or as the law requires. For example, enquiries that do
          not lead to work are deleted after a reasonable period, and
          financial records are kept for the period required by New Zealand
          tax law. When we no longer need information, we delete or
          anonymise it.
        </p>
      </LegalSection>

      <LegalSection heading="Your rights">
        <p>Under the Privacy Act 2020 you have the right to:</p>
        <ul>
          <li>ask us to confirm whether we hold personal information about you;</li>
          <li>ask for a copy of that information; and</li>
          <li>ask us to correct information you believe is wrong.</li>
        </ul>
        <p>
          To make a request, email{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We may need to confirm who
          you are first. We will respond within 20 working days, as the law
          requires. In limited cases the Act allows us to refuse a request,
          and if we do, we will explain why.
        </p>
      </LegalSection>

      <LegalSection heading="Making a complaint">
        <p>
          If you are unhappy with how we have handled your information,
          please tell us first so we can try to put it right. If you are
          still not satisfied, you can complain to the Office of the Privacy
          Commissioner at{" "}
          <a
            href="https://www.privacy.org.nz"
            target="_blank"
            rel="noopener noreferrer"
          >
            privacy.org.nz
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Children">
        <p>
          Our services are for businesses and organisations. This website is
          not aimed at children, and we do not knowingly collect information
          from anyone under 16.
        </p>
      </LegalSection>

      <LegalSection heading="Links to other websites">
        <p>
          Our site may link to other websites, including those of our clients.
          We are not responsible for their privacy practices, so please read
          their policies.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          We may update this policy from time to time. The &ldquo;last
          updated&rdquo; date at the top shows when it last changed. If we
          make a significant change, we will make that clear on the site.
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