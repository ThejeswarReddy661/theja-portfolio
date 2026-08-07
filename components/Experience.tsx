import Reveal from "@/components/Reveal";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-white/10 bg-zinc-950 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.35em] text-zinc-500">
                03 / Experience
              </p>

              <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
                Building reliable data and enterprise systems.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-end">
              <p className="max-w-xl text-lg leading-8 text-zinc-400">
                My professional experience spans enterprise analytics, database
                engineering, data warehousing, reporting, cloud platforms,
                quality engineering, and production data operations.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          {experiences.map((experience, index) => (
            <Reveal
              key={`${experience.company}-${experience.role}`}
              delay={Math.min(index * 0.08, 0.16)}
            >
              <article className="group border-t border-white/10 py-12">
                <div className="grid gap-10 lg:grid-cols-[0.28fr_0.72fr]">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-zinc-600">
                        {experience.number}
                      </span>

                      <span className="h-px w-12 bg-white/10 transition-all duration-300 group-hover:w-20 group-hover:bg-white/30" />
                    </div>

                    <p className="mt-7 font-mono text-sm text-zinc-400">
                      {experience.period}
                    </p>

                    <p className="mt-3 text-sm text-zinc-600">
                      {experience.location}
                    </p>
                  </div>

                  <div>
                    <h3 className="max-w-3xl text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl md:text-4xl">
                      {experience.role}
                    </h3>

                    <p className="mt-3 text-lg text-zinc-400">
                      {experience.company}
                    </p>

                    <p className="mt-7 max-w-3xl text-base leading-7 text-zinc-400">
                      {experience.summary}
                    </p>

                    <div className="mt-10 grid gap-4 xl:grid-cols-2">
                      {experience.responsibilities.map(
                        (responsibility, responsibilityIndex) => (
                          <Reveal
                            key={responsibility}
                            delay={Math.min(
                              responsibilityIndex * 0.025,
                              0.15,
                            )}
                          >
                            <div className="h-full rounded-2xl border border-white/10 bg-black/30 p-5 transition duration-300 hover:border-white/20 hover:bg-black/60">
                              <span className="font-mono text-xs text-zinc-600">
                                {String(responsibilityIndex + 1).padStart(
                                  2,
                                  "0",
                                )}
                              </span>

                              <p className="mt-4 text-sm leading-6 text-zinc-300">
                                {responsibility}
                              </p>
                            </div>
                          </Reveal>
                        ),
                      )}
                    </div>

                    <div className="mt-10">
                      <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                        Technologies & Areas
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {experience.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}