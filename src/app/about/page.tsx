
import Image from "next/image";
import Link from "next/link";

const journey = [
  {
    title: "Excel",
    status: "Completed",
    description: "Data cleaning, formulas, Pivot Tables and reporting.",
    color: "bg-emerald-400",
  },
  {
    title: "Power Query",
    status: "Completed",
    description: "Data importing, transformation and ETL workflows.",
    color: "bg-emerald-400",
  },
  {
    title: "Power BI",
    status: "99% Course Progress",
    description: "Data visualization, dashboards and basic data modeling.",
    color: "bg-blue-400",
  },
  {
    title: "SQL",
    status: "80% Course Progress",
    description: "Database querying, filtering, joins and analytical practice.",
    color: "bg-violet-400",
  },
  {
    title: "Python",
    status: "10% Course Progress",
    description: "Building programming fundamentals for data analytics.",
    color: "bg-amber-400",
  },
];

const tools = [
  "Microsoft Excel",
  "Power Query",
  "Power BI",
  "SQL",
  "Python",
];

export default function About() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080B14] text-[#F4F5F8]">
      {/* Shared-style navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080B14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            PRINCE<span className="text-[#4DA3FF]">.</span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            <Link href="/" className="text-sm text-slate-400 transition hover:text-white">
              Home
            </Link>
            <Link href="/about" className="text-sm font-semibold text-[#68B7FF]">
              About
            </Link>
            <Link href="/skills" className="text-sm text-slate-400 transition hover:text-white">
              Skills
            </Link>
            <Link href="/services" className="text-sm text-slate-400 transition hover:text-white">
              Services
            </Link>
            <Link href="/projects" className="text-sm text-slate-400 transition hover:text-white">
              Projects
            </Link>
          </nav>

          <Link
            href="/contact"
            className="rounded-full border border-[#4DA3FF]/40 px-5 py-2.5 text-sm font-medium transition hover:border-[#4DA3FF] hover:bg-[#4DA3FF]/10"
          >
            Let&apos;s Connect ↗
          </Link>
        </div>
      </header>

      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute -right-40 top-96 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      {/* About Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-10 lg:pt-28">
        <div className="mb-12">
          <p className="text-xs font-semibold tracking-[0.35em] text-[#68B7FF]">
            ABOUT ME
          </p>
          <div className="mt-5 h-px w-20 bg-gradient-to-r from-blue-400 to-violet-500" />
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Profile photo */}
          <div className="relative mx-auto w-full max-w-[390px]">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-violet-500/10 to-amber-300/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[1.7rem] border border-white/15 bg-[#111827] p-2 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem]">
                <Image
                  src="/prince-profile.png"
                  alt="Prince - Aspiring Data Analyst"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 390px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B14]/80 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6">
                  <p className="text-2xl font-bold">Prince.</p>
                  <p className="mt-1 text-sm text-blue-200">
                    Aspiring Data Analyst
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-4 rounded-xl border border-white/10 bg-[#111827] px-5 py-3 shadow-xl">
              <p className="text-xs text-slate-400">Based in</p>
              <p className="mt-1 text-sm font-semibold">Meerut, India</p>
            </div>
          </div>

          {/* Introduction */}
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-[#68B7FF]">
              CURIOUS MIND. ANALYTICAL MINDSET.
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Learning today.
              <br />
              <span className="bg-gradient-to-r from-[#4DA3FF] to-[#A78BFA] bg-clip-text text-transparent">
                Building for tomorrow.
              </span>
            </h1>

            <div className="mt-8 space-y-5 text-base leading-8 text-slate-400">
              <p>
                Hello! I&apos;m Prince, an aspiring Data Analyst from
                Meerut, Uttar Pradesh, India.
              </p>

              <p>
                I am developing my skills in Excel, Power Query,
                Power BI, SQL and Python. I enjoy understanding how
                data can be cleaned, transformed, analyzed and
                presented in a meaningful way.
              </p>

              <p>
                I believe in continuous learning, practical experience
                and teamwork. My goal is to contribute to a professional
                organization, grow into a team leadership role and
                provide useful data-related services as a freelancer.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Learning Journey */}
      <section className="relative border-y border-white/10 bg-[#0D1321]/70">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <p className="text-xs font-semibold tracking-[0.3em] text-[#68B7FF]">
            MY LEARNING JOURNEY
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Progress through learning.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            A snapshot of the tools and technologies I am learning
            as I work towards my Data Analytics career.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {journey.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#111827]/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold tracking-widest text-slate-500">
                    0{index + 1}
                  </span>
                  <span className={`h-2 w-2 rounded-full ${item.color}`} />
                </div>

                <h3 className="mt-5 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs font-semibold text-[#68B7FF]">
                  {item.status}
                </p>

                <p className="mt-4 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-7 text-xs leading-6 text-slate-500">
            Percentages represent course progress, not professional
            proficiency or work experience.
          </p>
        </div>
      </section>

      {/* Education and Career Vision */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <p className="text-xs font-semibold tracking-[0.3em] text-[#68B7FF]">
          MY FOUNDATION & AMBITION
        </p>

        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
          Where I am. Where I&apos;m going.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#111827]/80 p-8">
            <p className="text-xs font-semibold tracking-widest text-[#68B7FF]">
              EDUCATION
            </p>
            <h3 className="mt-5 text-2xl font-bold">Class 12th</h3>
            <p className="mt-3 text-sm text-slate-400">
              UP Board · Biology · 2026
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111827]/80 p-8">
            <p className="text-xs font-semibold tracking-widest text-[#D9BD8A]">
              CAREER VISION
            </p>
            <h3 className="mt-5 text-2xl font-bold">
              Learn. Collaborate. Grow.
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Build a successful Data Analytics career, contribute
              to a collaborative team, develop leadership skills
              and serve clients through freelancing.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#111C32] to-[#17152C] px-7 py-14 text-center sm:px-12">
          <p className="text-xs font-semibold tracking-[0.3em] text-[#68B7FF]">
            EXPLORE MY WORK
          </p>

          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            Let&apos;s turn curiosity into meaningful work.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400">
            Explore my learning progress, discover my projects
            and follow my journey in Data Analytics.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/projects"
              className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3.5 text-sm font-semibold transition hover:-translate-y-1"
            >
              View Projects ↗
            </Link>

            <Link
              href="/skills"
              className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold transition hover:border-blue-400/60"
            >
              Explore Skills ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 bg-[#080B14]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-8 sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="text-xl font-bold">
              PRINCE<span className="text-[#4DA3FF]">.</span>
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Turning Data Into Insights.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-xs text-slate-400">
            <Link href="/" className="hover:text-white">Home</Link>
            <Link href="/about" className="hover:text-white">About</Link>
            <Link href="/skills" className="hover:text-white">Skills</Link>
            <Link href="/projects" className="hover:text-white">Projects</Link>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Prince. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
