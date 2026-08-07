import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectArchitecture from "@/components/ProjectArchitecture";
import Reveal from "@/components/Reveal";
import { getProjectBySlug } from "@/data/projectDetails";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-24 pt-40 md:pb-32 md:pt-48">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

          <div className="absolute left-1/2 top-[-200px] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-white/[0.04] blur-[140px]" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-3 text-sm text-zinc-500 transition hover:text-white"
            >
              <span aria-hidden="true">←</span>
              Back to Projects
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-16 flex flex-wrap items-center gap-4">
              <span className="font-mono text-sm text-zinc-600">
                {project.number}
              </span>

              <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-zinc-500">
                {project.category}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-8 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-white sm:text-6xl md:text-8xl">
              {project.title}
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-400 md:text-xl">
              {project.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                View GitHub Repository
                <span aria-hidden="true">↗</span>
              </a>

              <Link
                href="/#contact"
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                Contact
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="border-t border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                Overview
              </p>

              <p className="mt-6 text-lg leading-8 text-zinc-300">
                {project.overview}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                Problem
              </p>

              <p className="mt-6 text-lg leading-8 text-zinc-400">
                {project.problem}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section className="border-t border-white/10 bg-black px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
              System Architecture
            </p>

            <h2 className="mt-6 max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-white md:text-6xl">
              From raw source data to analytics-ready information.
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-500">
              The architecture below represents the major processing,
              validation, storage, warehouse, and analytics stages implemented
              across this project.
            </p>
          </Reveal>

          <div className="mt-16">
            <ProjectArchitecture projectSlug={project.slug} />
          </div>
        </div>
      </section>

      {/* ENGINEERING DECISIONS */}
      <section className="border-t border-white/10 bg-zinc-950 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
              Engineering Decisions
            </p>

            <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-white md:text-6xl">
              Key implementation choices.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-4 md:grid-cols-2">
            {project.engineeringDecisions.map((decision, index) => (
              <Reveal
                key={decision}
                delay={Math.min(index * 0.03, 0.18)}
              >
                <article className="h-full rounded-2xl border border-white/10 bg-black p-6 transition duration-300 hover:border-white/20">
                  <span className="font-mono text-xs text-zinc-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="mt-5 text-sm leading-7 text-zinc-300">
                    {decision}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OUTCOMES + REPOSITORY */}
      <section className="border-t border-white/10 bg-black px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-16 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                  Outcomes
                </p>

                <h2 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-white">
                  What the system delivers.
                </h2>

                <div className="mt-8 space-y-4">
                  {project.outcomes.map((outcome, index) => (
                    <div
                      key={outcome}
                      className="flex gap-5 border-b border-white/10 pb-4"
                    >
                      <span className="font-mono text-xs text-zinc-700">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <p className="text-sm leading-6 text-zinc-300">
                        {outcome}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                  Repository Structure
                </p>

                <h2 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-white">
                  How the codebase is organized.
                </h2>

                <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
                  <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />

                    <span className="ml-3 font-mono text-xs text-zinc-600">
                      repository
                    </span>
                  </div>

                  <div className="p-5">
                    {project.repositoryStructure.map((folder) => (
                      <div
                        key={folder}
                        className="border-b border-white/10 py-3 font-mono text-sm text-zinc-400 last:border-0"
                      >
                        <span className="mr-3 text-zinc-700">├─</span>
                        {folder}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="border-t border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
              Technology Stack
            </p>

            <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">
              Technologies behind the platform.
            </h2>

            <div className="mt-10 flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-14 flex flex-wrap gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                Explore Full Repository
                <span aria-hidden="true">↗</span>
              </a>

              <Link
                href="/#projects"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                View Other Projects
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}