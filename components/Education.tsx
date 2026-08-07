import { education } from "@/data/education";

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-white/10 bg-zinc-950 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.35em] text-zinc-500">
              05 / Education
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              Academic foundation in computer science and scalable systems.
            </h2>
          </div>

          <div className="flex items-end">
            <p className="max-w-xl text-lg leading-8 text-zinc-400">
              My academic background strengthened my foundation in databases,
              scalable querying, parallel programming, software engineering,
              and systems design.
            </p>
          </div>
        </div>

        <div className="mt-20 space-y-6">
          {education.map((item) => (
            <article
              key={`${item.degree}-${item.institution}`}
              className="rounded-3xl border border-white/10 bg-black p-8 md:p-10"
            >
              <div className="grid gap-10 lg:grid-cols-[0.3fr_0.7fr]">
                <div>
                  <span className="font-mono text-xs text-zinc-600">
                    {item.number}
                  </span>

                  <p className="mt-6 font-mono text-sm text-zinc-400">
                    {item.period}
                  </p>

                  <p className="mt-3 text-sm text-zinc-600">
                    {item.location}
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">
                    {item.degree}
                  </h3>

                  <p className="mt-3 text-lg text-zinc-400">
                    {item.institution}
                  </p>

                  <div className="mt-8">
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                      GPA
                    </p>

                    <p className="mt-3 text-lg font-medium text-white">
                      {item.gpa}
                    </p>
                  </div>

                  <div className="mt-8">
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
                      Relevant Coursework
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}