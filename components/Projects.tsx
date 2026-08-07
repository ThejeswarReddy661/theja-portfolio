import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";
import Link from "next/link";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/10 bg-black px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.35em] text-zinc-500">
                04 / Featured Work
              </p>

              <h2 className="max-w-xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
                End-to-end systems, not isolated scripts.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-end">
              <p className="max-w-xl text-lg leading-8 text-zinc-400">
                My projects focus on complete data workflows: ingestion,
                transformation, validation, storage, warehouse modeling,
                analytics, testing, and deployment-oriented engineering.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 space-y-10">
          {projects.map((project, projectIndex) => (
            <Reveal
              key={project.title}
              delay={Math.min(projectIndex * 0.08, 0.16)}
            >
              <article className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
                <div className="border-b border-white/10 p-8 md:p-10">
                  <div className="flex flex-wrap items-start justify-between gap-6">
                    <span className="font-mono text-sm text-zinc-600">
                      {project.number}
                    </span>

                    <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-zinc-500">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-16 max-w-3xl text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                    {project.title}
                  </h3>

                  <p className="mt-6 max-w-3xl text-base leading-7 text-zinc-400 md:text-lg">
                    {project.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-black"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid lg:grid-cols-2">
                  <div className="border-b border-white/10 p-8 md:p-10 lg:border-b-0 lg:border-r">
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                      Architecture
                    </p>

                    <div className="mt-8">
                      {project.architecture.map((stage, index) => (
                        <div key={stage}>
                          <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-black px-5 py-4">
                            <span className="font-mono text-xs text-zinc-600">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="text-sm text-zinc-300">
                              {stage}
                            </span>
                          </div>

                          {index !== project.architecture.length - 1 && (
                            <div className="ml-7 h-6 w-px bg-white/10" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-8 md:p-10">
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                      Engineering Highlights
                    </p>

                    <div className="mt-8 space-y-5">
                      {project.highlights.map((highlight, index) => (
                        <div
                          key={highlight}
                          className="flex gap-4 border-b border-white/10 pb-5"
                        >
                          <span className="font-mono text-xs text-zinc-600">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <p className="text-sm leading-6 text-zinc-300">
                            {highlight}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 p-8 md:p-10">
                  <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                        Technology Stack
                      </p>

                      <div className="mt-4 flex max-w-3xl flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
                      >
                        View Case Study
                        <span aria-hidden="true">→</span>
                      </Link>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
                      >
                        Repository
                        <span aria-hidden="true">↗</span>
                      </a>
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