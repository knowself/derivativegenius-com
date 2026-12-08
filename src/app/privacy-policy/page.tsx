import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Derivative Genius",
  description:
    "How Derivative Genius collects, uses, and shares information when you visit www.derivativegenius.com, contact us, join the newsletter, or buy a service.",
};

const sections: {
  heading: string;
  body: React.ReactNode;
}[] = [
  {
    heading: "Information we collect",
    body: (
      <>
        <p>
          <strong className="font-semibold text-slate-900 dark:text-white">
            When you contact us.
          </strong>{" "}
          If you fill in the Project Inquiry Form on our contact page, we
          collect the name, email address, company (if given), service,
          budget (if given), and project description you type in. We use this
          only to reply to you and to follow up about your project.
        </p>
        <p>
          <strong className="font-semibold text-slate-900 dark:text-white">
            When you join the newsletter.
          </strong>{" "}
          If you subscribe to our newsletter, we collect your email address
          and store it in our subscriber list so we can send you the
          newsletter. You can unsubscribe at any time using the link in any
          newsletter email.
        </p>
        <p>
          <strong className="font-semibold text-slate-900 dark:text-white">
            When you create an account.
          </strong>{" "}
          The client portal sign-in is handled by Clerk, our sign-in
          provider. If you create an account, Clerk collects the account
          details you provide (such as your email address) under Clerk&apos;s
          own privacy policy. We do not see or store your password.
        </p>
        <p>
          <strong className="font-semibold text-slate-900 dark:text-white">
            When you browse the site.
          </strong>{" "}
          We use Vercel Analytics to see anonymous, aggregate statistics
          about visits to the site, such as which pages are viewed. This
          does not identify you personally. We also record anonymous clicks
          on portfolio projects (which project was clicked) in a server log,
          to see which work visitors look at. Neither of these collects your
          name, email address, or location.
        </p>
        <p>
          <strong className="font-semibold text-slate-900 dark:text-white">
            When you buy something.
          </strong>{" "}
          Our $49 reel service is paid through a Stripe payment link. Your
          payment is processed by Stripe, and we never see or store your
          card number. Stripe handles your payment details under
          Stripe&apos;s own privacy policy.
        </p>
      </>
    ),
  },
  {
    heading: "How we use your information",
    body: (
      <>
        <p>We use the information above only to:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Reply to your inquiries and discuss your project.</li>
          <li>Send the newsletter to people who asked for it.</li>
          <li>Run and improve the website.</li>
          <li>Process payments for services you buy.</li>
        </ul>
        <p>We do not sell your personal information to anyone.</p>
      </>
    ),
  },
  {
    heading: "Who we share it with",
    body: (
      <>
        <p>
          We share information only with the services that help us run the
          site:
        </p>
        <ul className="space-y-2">
          <li>
            <strong className="font-semibold text-slate-900 dark:text-white">
              Vercel
            </strong>{" "}
            — hosts the website and provides anonymous visit statistics.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-white">
              Neon
            </strong>{" "}
            — hosts the database where newsletter subscriptions and
            contact-form inquiries are stored.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-white">
              Postmark
            </strong>{" "}
            — sends the email notification we receive when you submit the
            contact form.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-white">
              Stripe
            </strong>{" "}
            — processes payments.
          </li>
          <li>
            <strong className="font-semibold text-slate-900 dark:text-white">
              Clerk
            </strong>{" "}
            — handles sign-in for the client portal.
          </li>
        </ul>
        <p>
          We do not share your information with anyone else except when
          required by law.
        </p>
      </>
    ),
  },
  {
    heading: "Cookies",
    body: (
      <p>
        This website&apos;s own code does not set cookies and does not use
        local storage. If you sign in to the client portal, Clerk may set
        cookies needed to keep you signed in.
      </p>
    ),
  },
  {
    heading: "How long we keep your information",
    body: (
      <p>
        We keep contact-form inquiries and newsletter subscriptions only as
        long as we need them for the purposes above — for example, while we
        are discussing a project with you, or while you stay subscribed to
        the newsletter. If you ask us to delete your information, we will do
        so unless we are required to keep it for legal reasons.
      </p>
    ),
  },
  {
    heading: "Children's privacy",
    body: (
      <p>
        This is a business website for adults. We do not knowingly collect
        personal information from children under 13. If you believe a child
        has given us information, contact us and we will delete it.
      </p>
    ),
  },
  {
    heading: "Your choices",
    body: (
      <ul className="list-disc space-y-1 pl-6">
        <li>
          <strong className="font-semibold text-slate-900 dark:text-white">
            Newsletter:
          </strong>{" "}
          unsubscribe at any time from the link in any newsletter email, or
          email us and ask to be removed.
        </li>
        <li>
          <strong className="font-semibold text-slate-900 dark:text-white">
            Contact information:
          </strong>{" "}
          email us at any time to ask what information we hold about you, or
          to ask us to correct or delete it.
        </li>
      </ul>
    ),
  },
  {
    heading: "Contact us",
    body: (
      <>
        <p>
          If you have any questions about this policy or your information,
          contact us:
        </p>
        <address className="not-italic">
          <span className="block font-semibold text-slate-900 dark:text-white">
            Derivative Genius
          </span>
          <span className="block">1904 Big Valley Road, Suite 143</span>
          <span className="block">Finley, CA 95435</span>
          <span className="block">
            Email:{" "}
            <a
              href="mailto:joe@derivativegenius.com"
              className="underline underline-offset-4"
            >
              joe@derivativegenius.com
            </a>
          </span>
        </address>
      </>
    ),
  },
  {
    heading: "Changes to this policy",
    body: (
      <p>
        If we change this policy, we will update the &ldquo;Last updated&rdquo;
        date above. Significant changes will be noted on this page.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
          <span className="block">
            <strong className="font-semibold text-slate-900 dark:text-white">
              Effective date:
            </strong>{" "}
            December 5, 2026
          </span>
          <span className="block">
            <strong className="font-semibold text-slate-900 dark:text-white">
              Last updated:
            </strong>{" "}
            December 5, 2026
          </span>
        </p>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Derivative Genius (&ldquo;we,&rdquo; &ldquo;us&rdquo;) runs the
          website at www.derivativegenius.com. This policy explains, in plain
          English, what information we collect when you visit or use the
          site, how we use it, and who we share it with.
        </p>
        {sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed">
              {section.body}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
