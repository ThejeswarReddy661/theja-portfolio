export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <a
            href="#home"
            className="text-lg font-semibold tracking-[-0.02em] text-white"
          >
            Thejeswar Reddy Mallu
          </a>

          <p className="mt-2 text-sm text-zinc-500">
            Data Engineer · Database Systems · Cloud Data Platforms
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex flex-wrap gap-5 text-sm text-zinc-500">
            <a
              href="https://github.com/ThejeswarReddy661"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/thejeswar-reddy-mallu/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href="mailto:thejamallu@gmail.com"
              className="transition hover:text-white"
            >
              Email
            </a>

            <a
              href="/resume/thejeswar-reddy-mallu-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Resume
            </a>
          </div>

          <p className="text-xs text-zinc-700">
            © 2026 Thejeswar Reddy Mallu. Built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  );
}