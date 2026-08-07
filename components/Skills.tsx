import Reveal from "@/components/Reveal";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/10 bg-zinc-950 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.35em] text-zinc-500">
                02 / Tech Stack
              </p>

              <h2 className="max-w-xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
                Technologies demonstrated through real projects.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-end">
              <p className="max-w-xl text-lg leading-8 text-zinc-400">
                This stack is based on technologies I have used across my
                end-to-end data engineering projects, covering ingestion,
                processing, cloud storage, warehousing, testing, analytics, and
                continuous integration.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.title}
              delay={Math.min(index * 0.04, 0.2)}
            >
              <article className="group h-full bg-zinc-950 p-8 transition-colors duration-300 hover:bg-zinc-900">
                <div className="flex items-start justify-between gap-8">
                  <div>
                    <h3 className="text-xl font-medium text-white">
                      {group.title}
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-6 text-zinc-500">
                      {group.description}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-zinc-600">
                    {group.number}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-zinc-400 transition group-hover:border-white/20 group-hover:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}