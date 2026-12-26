import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | TGBEAM",
  description:
    "Privacy Policy for TGBEAM Studio, including how information and Pinterest data are collected, used, and stored.",
};

export default function PrivacyPage() {
  return (
    <section className="min-h-screen bg-white">
      <article className="max-w-3xl mx-auto px-6 py-16 space-y-10 text-zinc-800">
        <header className="space-y-3">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-900">
            TGBEAM Studio — Privacy Policy
          </h1>
          <p className="text-sm font-medium text-zinc-700">
            Effective date: December 25, 2026
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
            1. Overview
          </h2>
          <p className="text-sm leading-7 text-zinc-700">
            TGBEAM Studio is a private creative management application designed
            to support music releases, content production, visual research, and
            social media performance tracking.
          </p>
          <p className="text-sm leading-7 text-zinc-700">
            This Privacy Policy describes how TGBEAM Studio collects, uses,
            stores, and manages information.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
            2. Information Collected
          </h2>
          <p className="text-sm leading-7 text-zinc-700">
            TGBEAM Studio may collect and process:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm leading-7 text-zinc-700">
            <li>
              User-provided creative references, images, links, and notes.
            </li>
            <li>Campaign information, production schedules, and tasks.</li>
            <li>Social media performance metrics entered by the user.</li>
            <li>
              Pinterest board information, pin identifiers, image references,
              descriptions, and source URLs, when the Pinterest integration is
              enabled and authorized.
            </li>
            <li>
              Authentication information necessary to maintain authorized
              integrations.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
            3. Use of Pinterest Data
          </h2>
          <p className="text-sm leading-7 text-zinc-700">
            When authorized, TGBEAM Studio uses the Pinterest API exclusively to
            retrieve boards and pins for private creative research, visual
            organization, and campaign planning.
          </p>
          <p className="text-sm leading-7 text-zinc-700">
            The Pinterest integration is intended to be read-only. TGBEAM Studio
            does not use this integration to publish, modify, or delete content
            on Pinterest.
          </p>
          <p className="text-sm leading-7 text-zinc-700">
            Pinterest data is not sold or used for advertising, commercial
            profiling, or unrelated purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
            4. Data Storage and Security
          </h2>
          <p className="text-sm leading-7 text-zinc-700">
            TGBEAM Studio uses hosted infrastructure to process and store
            application data. Access to the private workspace is restricted to
            authorized users.
          </p>
          <p className="text-sm leading-7 text-zinc-700">
            Reasonable safeguards are intended to protect application data and
            integration credentials against unauthorized access.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
            5. Data Sharing
          </h2>
          <p className="text-sm leading-7 text-zinc-700">
            TGBEAM Studio does not sell or rent personal information.
            Information may be processed by infrastructure and service providers
            necessary to operate the application, or disclosed when legally
            required.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
            6. Data Retention and Deletion
          </h2>
          <p className="text-sm leading-7 text-zinc-700">
            Information is retained as necessary to provide the
            application&apos;s functionality, subject to applicable platform
            requirements.
          </p>
          <p className="text-sm leading-7 text-zinc-700">
            Users may revoke Pinterest authorization through their Pinterest
            account settings and request deletion of imported information and
            associated integration credentials using the contact information
            below.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
            7. Third-Party Services
          </h2>
          <p className="text-sm leading-7 text-zinc-700">
            TGBEAM Studio may integrate with third-party platforms, including
            Pinterest. These platforms maintain their own privacy policies and
            terms of service.
          </p>
          <p className="text-sm leading-7 text-zinc-700">
            Pinterest&apos;s Privacy Policy is available at{" "}
            <a
              href="https://policy.pinterest.com/en/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-zinc-900"
            >
              https://policy.pinterest.com/en/privacy-policy
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
            8. Changes to This Policy
          </h2>
          <p className="text-sm leading-7 text-zinc-700">
            This Privacy Policy may be updated to reflect changes in application
            functionality, data handling practices, or applicable requirements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900">
            9. Contact
          </h2>
          <p className="text-sm leading-7 text-zinc-700">
            For privacy inquiries, data deletion requests, or questions
            regarding this policy, please contact:
          </p>
          <address className="not-italic text-sm leading-7 text-zinc-700">
            TGBEAM Studio
            <br />
            Email:{" "}
            <a
              href="mailto:tolu@tgbeam.com"
              className="underline underline-offset-2 hover:text-zinc-900"
            >
              tolu@tgbeam.com
            </a>
            <br />
            Website:{" "}
            <a
              href="https://tgbeam.com"
              className="underline underline-offset-2 hover:text-zinc-900"
            >
              tgbeam.com
            </a>
          </address>
        </section>
      </article>
    </section>
  );
}
