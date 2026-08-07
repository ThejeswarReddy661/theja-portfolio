export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-black px-6 pt-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]" />

        <div className="absolute left-1/2 top-[-180px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white/[0.06] blur-[140px]" />

        <div className="absolute bottom-[-180px] right-[-120px] h-[420px] w-[420px] rounded-full bg-white/[0.03] blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl py-20 md:py-28">
        <div className="mb-10 flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>

            <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-300">
              Open to data engineering opportunities
            </span>
          </div>

          <span className="text-xs uppercase tracking-[0.2em] text-zinc-600">
            United States
          </span>
        </div>

        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="mb-7 text-sm font-medium uppercase tracking-[0.35em] text-zinc-500">
              Data Engineering · Databases · Cloud Platforms
            </p>

            <h1 className="max-w-5xl text-5xl font-bold leading-[0.92] tracking-[-0.055em] text-white sm:text-6xl md:text-8xl lg:text-[7.5rem]">
              Thejeswar
              <br />
              Reddy Mallu
            </h1>

            <p className="mt-9 max-w-3xl text-lg leading-8 text-zinc-400 md:text-xl">
              I design and support enterprise data systems, cloud platforms,
              databases, ETL and ELT workflows, analytics solutions, and
              reliable reporting pipelines.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                Explore Projects

                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </a>

              <a
                href="/resume/thejeswar-reddy-mallu-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/[0.05]"
              >
                View Resume
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-300 transition hover:border-white/40 hover:bg-white/[0.05] hover:text-white"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="lg:pb-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-sm md:p-8">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-600">
                  Engineering Profile
                </p>

                <span className="font-mono text-xs text-zinc-700">
                  01 / 04
                </span>
              </div>

              <div className="mt-8 space-y-6">
                <div className="border-b border-white/10 pb-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-600">
                    Core
                  </p>

                  <p className="mt-2 text-lg font-medium text-white">
                    SQL · Python · ETL/ELT
                  </p>
                </div>

                <div className="border-b border-white/10 pb-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-600">
                    Databases
                  </p>

                  <p className="mt-2 text-lg font-medium text-white">
                    Snowflake · Oracle · SQL Server
                  </p>
                </div>

                <div className="border-b border-white/10 pb-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-600">
                    Cloud
                  </p>

                  <p className="mt-2 text-lg font-medium text-white">
                    AWS · Azure
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-600">
                    Analytics
                  </p>

                  <p className="mt-2 text-lg font-medium text-white">
                    Power BI · SAS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-white/10 pt-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <p className="font-mono text-xs text-zinc-600">
                01
              </p>

              <p className="mt-3 text-sm text-zinc-500">
                Data Engineering
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                Pipelines & Warehousing
              </p>
            </div>

            <div>
              <p className="font-mono text-xs text-zinc-600">
                02
              </p>

              <p className="mt-3 text-sm text-zinc-500">
                Database Systems
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                Administration & Performance
              </p>
            </div>

            <div>
              <p className="font-mono text-xs text-zinc-600">
                03
              </p>

              <p className="mt-3 text-sm text-zinc-500">
                Cloud Platforms
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                AWS & Microsoft Azure
              </p>
            </div>

            <div>
              <p className="font-mono text-xs text-zinc-600">
                04
              </p>

              <p className="mt-3 text-sm text-zinc-500">
                Analytics
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                Power BI & SAS
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}