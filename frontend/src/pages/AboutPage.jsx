const TEAM = [
  {
    name: "AI Editorial Engine",
    role: "Chief Reporter",
    bio: "Processes thousands of data sources daily to surface the most relevant, accurate, and timely stories.",
  },
  {
    name: "Fact-Check Module",
    role: "Verification Lead",
    bio: "Cross-references every claim against trusted databases before publication — zero tolerance for misinformation.",
  },
  {
    name: "Human Oversight Board",
    role: "Editorial Review",
    bio: "A rotating panel of journalists who audit AI output and set editorial standards for the platform.",
  },
];

const VALUES = [
  {
    title: "Accuracy First",
    description:
      "Every story is verified before it goes live. We would rather publish late than publish wrong.",
  },
  {
    title: "Full Transparency",
    description:
      "We disclose when content is AI-generated and cite every source. Readers deserve to know how their news is made.",
  },
  {
    title: "Speed Without Sacrifice",
    description:
      "AI lets us move at the speed of the internet without cutting corners on quality or integrity.",
  },
  {
    title: "No Filter Bubbles",
    description:
      "Our algorithms are tuned for breadth, not engagement bait. We surface what matters, not just what trends.",
  },
];

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
            About Us
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight max-w-3xl mb-6">
            The future of news is intelligent, honest, and fast.
          </h1>
          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl">
            Real-time intelligence. Verified facts. Zero noise. We cover the
            world so you never miss what matters — powered by AI, held to
            human standards.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
        {/* Mission */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-4">
                Our Mission
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary leading-snug mb-6">
                Democratising access to quality reporting.
              </h2>
            </div>
            <div className="space-y-4 text-secondary leading-relaxed">
              <p>
                Millions of stories break every day. Traditional newsrooms can
                cover a fraction of them. We built The AI News to close that
                gap — using large language models and real-time data pipelines
                to monitor, synthesise, and publish at a scale no human team
                can match.
              </p>
              <p>
                We don't replace journalists. We amplify them. Our AI handles
                the volume; our editorial board handles the judgement. The
                result is a publication that is simultaneously broader and more
                rigorous than the legacy press.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t-2 border-primary" />

        {/* Values */}
        <section>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-10">
            What We Stand For
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((v) => (
              <div key={v.title}>
                <h3 className="font-serif text-lg font-bold text-primary mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Team */}
        <section>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-10">
            The Team
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="p-6 bg-warm rounded-lg border border-border"
              >
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                  <span className="text-white font-serif font-bold text-lg">
                    {member.name[0]}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-primary mb-0.5">
                  {member.name}
                </h3>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-secondary leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Contact */}
        <section id="contact">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted mb-4">
                Contact
              </p>
              <h2 className="font-serif text-3xl font-bold text-primary mb-4">
                Get in touch.
              </h2>
              <p className="text-secondary leading-relaxed mb-8">
                We welcome tips, corrections, partnership inquiries, and
                feedback. Every message is read by a human.
              </p>
              <div className="space-y-4">
                {[
                  { label: "Editorial", value: "editorial@ainews.example" },
                  { label: "Partnerships", value: "partners@ainews.example" },
                  { label: "Press", value: "press@ainews.example" },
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

            <div className="p-8 bg-warm rounded-lg border border-border">
              <h3 className="font-serif text-xl font-bold text-primary mb-1">
                Send us a message
              </h3>
              <p className="text-sm text-muted mb-6">
                We aim to respond within one business day.
              </p>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 text-sm border border-border rounded-lg bg-white text-primary placeholder:text-muted focus:outline-none focus:border-primary/30"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-2.5 text-sm border border-border rounded-lg bg-white text-primary placeholder:text-muted focus:outline-none focus:border-primary/30"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-muted mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="What's on your mind?"
                    className="w-full px-4 py-2.5 text-sm border border-border rounded-lg bg-white text-primary placeholder:text-muted focus:outline-none focus:border-primary/30 resize-none"
                  />
                </div>
                <button className="w-full px-4 py-2.5 text-sm font-medium bg-primary text-white rounded-lg hover:bg-secondary transition-colors cursor-pointer border-0">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
