import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";
import Link from "next/link";

const engineeringPractices = [
  {
    number: "01",
    title: "Structured Repositories",
    description:
      "Projects are organized around ingestion, transformation, validation, storage, analytics, documentation, and testing rather than being maintained as isolated scripts.",
  },
  {
    number: "02",
    title: "Data Quality",
    description:
      "Validation, reconciliation, rejected-record handling, and automated tests are incorporated into the data workflows.",
  },
  {
    number: "03",
    title: "Cloud & Warehousing",
    description:
      "Projects demonstrate cloud storage, warehouse integration, dimensional modeling, analytical layers, and reusable reporting structures.",
  },
  {
    number: "04",
    title: "Testing & CI",
    description:
      "PyTest and GitHub Actions are used where appropriate to make pipeline and warehouse validation repeatable.",
  },
];

export default function GitHubEngineering() {
  return (
    <section
      id="engineering"
      className="border-t border-white/10 bg-zinc-950 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.35em] text-zinc-500">
                07 / Engineering
              </p>

              <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
                From repository structure to working data systems.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-end">
              <p className="max-w-xl text-lg leading-8 text-zinc-400">
                My GitHub projects focus on complete engineering workflows:
                source ingestion, processing, validation, cloud storage,
                warehousing, analytics, automated testing, and maintainable
                repository design.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-4 md:grid-cols-2">
          {engineeringPractices.map((practice, index) => (
            <Reveal
              key={practice.title}
              delay={Math.min(index * 0.05, 0.15)}
            >
              <article className="group h-full rounded-2xl border border-white/10 bg-black p-7 transition duration-300 hover:border-white/20 hover:bg-zinc-950">
                <div className="flex items-start justify-between gap-6">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-600">
                    Engineering Practice
                  </p>

                  <span className="font-mono text-xs text-zinc-700">
                    {practice.number}
                  </span>
                </div>

                <h3 className="mt-10 text-2xl font-medium tracking-[-0.03em] text-white">
                  {practice.title}
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-500">
                  {practice.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                  Featured Repositories
                </p>

                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
                  Explore the implementation.
                </h3>
              </div>

              <a
                href="https://github.com/ThejeswarReddy661"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm font-medium text-zinc-400 transition hover:text-white"
              >
                View GitHub Profile
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>

          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10">
            {projects.map((project, index) => (
              <Reveal
                key={project.slug}
                delay={Math.min(index * 0.07, 0.14)}
              >
                <article className="group border-b border-white/10 bg-black p-7 last:border-b-0 md:p-9">
                  <div className="grid gap-8 lg:grid-cols-[0.18fr_0.52fr_0.3fr] lg:items-center">
                    <div>
                      <span className="font-mono text-sm text-zinc-700">
                        {project.number}
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-600">
                        {project.category}
                      </p>

                      <h4 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-white">
                        {project.title}
                      </h4>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies
                          .slice(0, 6)
                          .map((technology) => (
                            <span
                              key={technology}
                              className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500"
                            >
                              {technology}
                            </span>
                          ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 lg:justify-end">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white"
                      >
                        Case Study
                        <span aria-hidden="true">→</span>
                      </Link>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
                      >
                        Repository
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.08}>
          <div className="mt-16 rounded-3xl border border-white/10 bg-black p-8 md:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                  Development Workflow
                </p>

                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-white">
                  Build. Validate. Version. Improve.
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "01 / Design the data flow",
                  "02 / Implement transformations",
                  "03 / Validate data quality",
                  "04 / Test the pipeline",
                  "05 / Version changes with Git",
                  "06 / Automate checks with CI",
                  "07 / Document architecture",
                  "08 / Publish reusable outputs",
                ].map((step) => (
                  <div
                    key={step}
                    className="rounded-xl border border-white/10 px-5 py-4 font-mono text-xs text-zinc-400"
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}