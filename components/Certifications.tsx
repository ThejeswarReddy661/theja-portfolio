import { certifications } from "@/data/certifications";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="border-t border-white/10 bg-black px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.35em] text-zinc-500">
              06 / Certifications
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              Continuous learning across data, cloud, development, and platforms.
            </h2>
          </div>

          <div className="flex items-end">
            <p className="max-w-xl text-lg leading-8 text-zinc-400">
              I continue expanding my technical foundation through structured
              learning across data analysis, cloud platforms, version control,
              DevOps, Python, and enterprise systems.
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification) => (
            <article
              key={`${certification.name}-${certification.provider}`}
              className="group flex min-h-[240px] flex-col justify-between bg-black p-8 transition duration-300 hover:bg-zinc-950"
            >
              <span className="font-mono text-xs text-zinc-600">
                {certification.number}
              </span>

              <div>
                <h3 className="text-xl font-medium leading-7 text-white">
                  {certification.name}
                </h3>

                <p className="mt-3 text-sm text-zinc-500">
                  {certification.provider}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}