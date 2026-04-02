interface AboutMeSectionProps {
  name: string;
  role: string;
  bio: string;
  portfolioLinks: Array<{
    label: string;
    url: string;
  }>;
  cvPath: string;
}

export default function AboutMeSection({
  name,
  role,
  bio,
  portfolioLinks,
  cvPath,
}: AboutMeSectionProps) {
  return (
    <section id="about-me" className="p-5 md:p-8 scroll-mt-20">
      <div className="panel p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              About Me
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900 md:text-3xl">
              {name}
            </h2>
            <p className="mt-1 text-sm font-medium text-emerald-700">{role}</p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
              {bio}
            </p>
          </div>

          <a
            href={cvPath}
            download
            className="btn-primary"
            aria-label="Download CV PDF"
          >
            Download CV
          </a>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-5">
          <div className="lg:col-span-2 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4">
            <h3 className="section-title">Portfolio Links</h3>
            <div className="mt-3 grid gap-2.5">
              {portfolioLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary text-center"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 rounded-xl border border-slate-200/80 bg-white p-3">
            <h3 className="section-title mb-2">CV Preview</h3>
            <div className="h-120 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
              <iframe
                src={cvPath}
                title="CV Preview"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
