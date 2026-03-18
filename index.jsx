export default function ProjectsPortfolioLandingPage() {
  const projects = [
    {
      title: "SignalForge",
      category: "AI Workflow Tool",
      description:
        "An experiment-driven platform for turning messy ideas into repeatable workflows with smart prompts, automation, and lightweight dashboards.",
      tags: ["AI", "Automation", "Productivity"],
    },
    {
      title: "PulseBoard",
      category: "Analytics Dashboard",
      description:
        "A clean command center for monitoring product health, usage trends, and project momentum across indie products in one place.",
      tags: ["Analytics", "Dashboard", "SaaS"],
    },
    {
      title: "PatchKit",
      category: "Developer Utility",
      description:
        "A toolkit for rapidly shipping polished MVP features with reusable components, sensible defaults, and deploy-ready structure.",
      tags: ["Dev Tools", "Frontend", "MVP"],
    },
  ];

  const principles = [
    "Build fast, but with intent",
    "Explore emerging tech without hype blindness",
    "Focus on useful tools over flashy noise",
    "Ship ideas that address real friction",
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-8%] h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-10%] top-[18%] h-96 w-96 rounded-full bg-fuchsia-500/15 blur-3xl" />
        <div className="absolute bottom-[-12%] left-[20%] h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex max-w-7xl flex-col px-6 py-8 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/50">Portfolio</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Indie Builder
            </h1>
          </div>

          <nav className="hidden gap-8 text-sm text-white/70 md:flex">
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>
        </header>

        <section className="grid items-center gap-12 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-cyan-200 backdrop-blur">
              Programming Projects Showcase
            </div>

            <h2 className="mt-8 max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
              Building useful software from ambitious ideas.
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
              Indie app builder who enjoys turning scrappy ideas into purposeful tools.
              Constantly experimenting with emerging technologies to launch projects
              that solve real, pressing problems.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-2xl bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition hover:scale-[1.02]"
              >
                View Projects
              </a>
              <a
                href="#about"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                About Me
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div className="rounded-[1.5rem] border border-white/10 bg-zinc-900/90 p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm text-white/50">Current Focus</p>
                    <h3 className="mt-1 text-xl font-semibold">Shipping practical experiments</h3>
                  </div>
                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                    Active
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {principles.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/5 p-4"
                    >
                      <div className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                      <p className="text-sm leading-7 text-white/75">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-white/45">Selected Work</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Projects built to be useful, not just impressive.
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-7 text-white/60">
              A showcase of tools, systems, and experiments shaped by curiosity,
              urgency, and a bias toward shipping.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/80">
                  {project.category}
                </p>
                <h4 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                  {project.title}
                </h4>
                <p className="mt-4 text-sm leading-7 text-white/65">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-sm text-white/55">
                  <span>Case Study</span>
                  <span className="transition group-hover:translate-x-1">→</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="grid gap-6 py-20 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/[0.03] p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-white/45">About Me</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight">Why I build</h3>
            <p className="mt-6 text-base leading-8 text-white/70">
              I like the messy stage where ideas are still rough, constraints are real,
              and the solution has to earn its place. My work sits at the intersection of
              experimentation, product thinking, and practical execution.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-white/45">Approach</p>
              <h4 className="mt-3 text-xl font-semibold">Fast iteration</h4>
              <p className="mt-4 text-sm leading-7 text-white/65">
                I prototype quickly, learn from friction, and refine until an idea becomes a
                product people can actually use.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-white/45">Mindset</p>
              <h4 className="mt-3 text-xl font-semibold">Emerging tech, grounded use</h4>
              <p className="mt-4 text-sm leading-7 text-white/65">
                I enjoy testing new technologies, but I care most about whether they solve a
                real problem clearly and reliably.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:col-span-2">
              <p className="text-sm text-white/45">What this portfolio represents</p>
              <h4 className="mt-3 text-xl font-semibold">A builder’s lab in public</h4>
              <p className="mt-4 text-sm leading-7 text-white/65">
                These projects reflect a working style built around curiosity, adaptability,
                and shipping purposeful software. Each one starts with a rough edge worth smoothing out.
              </p>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="mb-8 rounded-[2rem] border border-white/10 bg-white/5 px-8 py-10 backdrop-blur"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-white/45">Let’s Connect</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">
                Looking for a builder who can turn raw ideas into real products?
              </h3>
            </div>
            <a
              href="mailto:hello@example.com"
              className="inline-flex rounded-2xl bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition hover:scale-[1.02]"
            >
              Say Hello
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
