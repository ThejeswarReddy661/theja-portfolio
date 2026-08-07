export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-black px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.35em] text-zinc-500">
          08 / Contact
        </p>

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <h2 className="max-w-4xl text-5xl font-semibold tracking-[-0.05em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
              Let&apos;s build something useful.
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
              I&apos;m interested in opportunities involving data engineering,
              database systems, cloud data platforms, analytics, data
              warehousing, and enterprise data solutions.
            </p>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-600">
              Get in touch
            </p>

            <a
              href="mailto:thejamallu@gmail.com"
              className="mt-6 break-all text-2xl font-medium text-white transition-colors hover:text-zinc-400 md:text-3xl"
            >
              thejamallu@gmail.com
            </a>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href="mailto:thejamallu@gmail.com"
                className="flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 text-sm text-zinc-300 transition hover:border-white/30 hover:bg-white/5"
              >
                Email Me
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/thejeswar-reddy-mallu/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 text-sm text-zinc-300 transition hover:border-white/30 hover:bg-white/5"
              >
                LinkedIn
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="https://github.com/ThejeswarReddy661"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 text-sm text-zinc-300 transition hover:border-white/30 hover:bg-white/5"
              >
                GitHub
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="/resume/thejeswar-reddy-mallu-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                View Resume
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}