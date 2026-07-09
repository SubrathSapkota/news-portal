const LAST_UPDATED = "July 9, 2026";

const SECTIONS = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: `By accessing or using The AI News ("the Platform"), you agree to be bound by these Terms and Conditions. If you do not agree to all of these terms, you may not access or use the Platform. Your continued use of the Platform following the posting of any changes constitutes your acceptance of those changes. These terms apply to all visitors, users, and others who access or use the Platform.`,
  },
  {
    id: "responsibilities",
    title: "2. User Responsibilities",
    content: `You agree to use the Platform only for lawful purposes and in a manner that does not infringe the rights of others. You must not use the Platform to transmit unsolicited communications, distribute malware, attempt to gain unauthorised access to any systems, or engage in any conduct that restricts or inhibits any other user from using the Platform. You are responsible for maintaining the confidentiality of any account credentials and for all activities that occur under your account.`,
  },
  {
    id: "intellectual-property",
    title: "3. Intellectual Property Rights",
    content: `All content on the Platform — including but not limited to articles, text, graphics, logos, images, and AI-generated summaries — is the property of The AI News or its content suppliers and is protected by applicable intellectual property laws. You may not reproduce, distribute, modify, create derivative works of, publicly display, or otherwise exploit any content without prior written permission. Limited personal, non-commercial use of content is permitted provided you retain all copyright and proprietary notices.`,
  },
  {
    id: "liability",
    title: "4. Limitation of Liability",
    content: `To the fullest extent permitted by law, The AI News shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Platform or its content. The Platform and all content are provided on an "as is" and "as available" basis without warranties of any kind. We do not warrant that the Platform will be uninterrupted, error-free, or free of viruses or other harmful components. Your sole remedy for dissatisfaction is to stop using the Platform.`,
  },
  {
    id: "privacy",
    title: "5. Privacy and Data Usage",
    content: `Your use of the Platform is also governed by our Privacy Policy, which is incorporated into these Terms by reference. We collect and process data in accordance with applicable data protection laws. By using the Platform, you consent to the collection, processing, and use of your information as described in the Privacy Policy. We may use anonymised usage data to improve our AI editorial systems and personalise content recommendations. We do not sell your personal data to third parties.`,
  },
  {
    id: "third-party",
    title: "6. Third-Party Links and Services",
    content: `The Platform may contain links to third-party websites or services that are not owned or controlled by The AI News. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services. We do not warrant the offerings of any third parties or their websites. You acknowledge and agree that The AI News shall not be responsible or liable for any damage or loss caused in connection with the use of any third-party content, goods, or services.`,
  },
  {
    id: "changes",
    title: "7. Changes to Terms",
    content: `We reserve the right to modify these Terms at any time at our sole discretion. We will provide notice of significant changes by updating the "Last Updated" date at the top of this page and, where appropriate, by notifying users via the Platform. Your continued use of the Platform after any changes constitutes your acceptance of the revised Terms. We encourage you to review these Terms periodically. If you do not agree to the revised Terms, you must stop using the Platform.`,
  },
  {
    id: "governing-law",
    title: "8. Governing Law",
    content: `These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which The AI News operates, without regard to its conflict of law provisions. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts of that jurisdiction. If any provision of these Terms is found to be unenforceable, the remaining provisions shall remain in full force and effect.`,
  },
];

export default function TermsPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40 mb-4">
            Legal
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight max-w-2xl mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-white/50 text-sm">
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12">

          {/* Table of contents — sticky sidebar on desktop */}
          <aside className="hidden lg:block">
            <div className="sticky top-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-4">
                Contents
              </p>
              <nav className="space-y-2">
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-sm text-secondary hover:text-primary transition-colors no-underline leading-snug"
                  >
                    {s.title}
                  </a>
                ))}
                <a
                  href="#contact"
                  className="block text-sm text-secondary hover:text-primary transition-colors no-underline leading-snug"
                >
                  Contact &amp; Legal Inquiries
                </a>
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <div className="min-w-0">
            {/* Introduction */}
            <div className="mb-10 pb-10 border-b border-border">
              <p className="text-secondary leading-relaxed">
                These Terms and Conditions govern your use of The AI News platform
                and all content, features, and services made available through it.
                Please read these terms carefully before using the Platform. By
                accessing any part of the Platform, you agree to be legally bound
                by these terms.
              </p>
            </div>

            {/* Sections */}
            <div className="space-y-10">
              {SECTIONS.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={idx < SECTIONS.length - 1 ? "pb-10 border-b border-border" : ""}
                >
                  <h2 className="font-serif text-xl font-bold text-primary mb-4">
                    {section.title}
                  </h2>
                  <p className="text-secondary leading-relaxed text-[15px]">
                    {section.content}
                  </p>
                </section>
              ))}

              {/* Contact section */}
              <section id="contact" className="pt-2">
                <div className="p-8 bg-warm rounded-lg border border-border">
                  <h2 className="font-serif text-xl font-bold text-primary mb-2">
                    Contact &amp; Legal Inquiries
                  </h2>
                  <p className="text-secondary text-sm leading-relaxed mb-6">
                    If you have questions about these Terms, wish to report a
                    violation, or need to reach our legal team for any other
                    reason, please contact us using the details below. We aim
                    to respond to all legal inquiries within five business days.
                  </p>
                  <div className="space-y-3">
                    {[
                      { label: "Legal", value: "legal@ainews.example" },
                      { label: "Compliance", value: "compliance@ainews.example" },
                      { label: "General", value: "contact@ainews.example" },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex gap-6 items-baseline">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted w-24 shrink-0">
                          {label}
                        </span>
                        <a
                          href={`mailto:${value}`}
                          className="text-sm text-primary underline underline-offset-4 decoration-border-dark hover:decoration-primary transition-colors"
                        >
                          {value}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
