import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-white/10 bg-black px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.35em] text-zinc-500">
                01 / About
              </p>

              <h2 className="max-w-xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
                Engineering data that people can rely on.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex flex-col justify-end">
              <p className="max-w-xl text-lg leading-8 text-zinc-400">
                I am a data-focused engineer with experience working across data
                pipelines, databases, analytics, automation, and enterprise
                software systems.
              </p>

              <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
                I enjoy taking raw and complex data, designing reliable
                processing workflows, and transforming it into structured,
                business-ready information that can support reporting,
                analytics, and decision-making.
              </p>

              <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
                My approach is centered around reliability, maintainability,
                testing, and understanding how every part of a data system works
                together from ingestion to the final consumer.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal delay={0.05}>
            <div className="h-full bg-black p-8">
              <p className="text-sm text-zinc-500">01</p>

              <h3 className="mt-8 text-lg font-medium text-white">
                Data Engineering
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-500">
                Building dependable pipelines that move and transform data
                efficiently.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full bg-black p-8">
              <p className="text-sm text-zinc-500">02</p>

              <h3 className="mt-8 text-lg font-medium text-white">
                Data Warehousing
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-500">
                Designing structured data models for analytics and reporting.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="h-full bg-black p-8">
              <p className="text-sm text-zinc-500">03</p>

              <h3 className="mt-8 text-lg font-medium text-white">
                Cloud Platforms
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-500">
                Developing modern data solutions using scalable cloud
                infrastructure.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="h-full bg-black p-8">
              <p className="text-sm text-zinc-500">04</p>

              <h3 className="mt-8 text-lg font-medium text-white">
                Analytics
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-500">
                Turning processed data into information that supports better
                decisions.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}