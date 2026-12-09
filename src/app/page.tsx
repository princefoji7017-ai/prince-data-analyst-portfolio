
import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080B14] text-[#F4F5F8]">
      {/* Cinematic background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-violet-600/20 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />
      </div>

      {/* Navigation */}
      <header className="relative z-10 border-b border-white/10 bg-[#080B14]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            PRINCE<span className="text-[#4DA3FF]">.</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-[#68B7FF]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="rounded-full border border-[#4DA3FF]/50 px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#4DA3FF] hover:bg-[#4DA3FF]/10"
          >
            Let&apos;s Connect ↗
          </Link>
        </div>
      </header>

      {/* Homepage Hero */}
      <section className="relative z-10 mx-auto flex min-h-[calc(100svh-82px)] max-w-7xl items-center px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          
          {/* Introduction */}
          <div className="max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
              <span className="text-xs font-semibold tracking-[0.16em] text-blue-200">
                ASPIRING DATA ANALYST · MEERUT, INDIA
              </span>
            </div>

            <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-slate-400">
              Hello, I&apos;m
            </p>

            <h1 className="text-6xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
              Prince<span className="text-[#4DA3FF]">.</span>
            </h1>

            <h2 className="mt-7 max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">
              Turning Data Into{" "}
              <span className="bg-gradient-to-r from-[#4DA3FF] via-[#8C83FF] to-[#D9BD8A] bg-clip-text text-transparent">
                Insights.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              I am building my journey in Data Analytics through practical
              learning, analytical thinking and real-world projects.
              Passionate about teamwork, continuous improvement and
              data-driven decisions.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded-full bg-gradient-to-r from-[#2878E8] to-[#6558D9] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:shadow-blue-500/25"
              >
                Explore My Projects ↗
              </Link>

              <Link
                href="/about"
                className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-[#4DA3FF]/60 hover:bg-white/[0.07]"
              >
                Discover My Journey
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-xs font-medium tracking-wider text-slate-500">
              <span>DATA ANALYTICS</span>
              <span>PROBLEM SOLVING</span>
              <span>CONTINUOUS LEARNING</span>
            </div>
          </div>

          {/* Real profile photo */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-violet-500/15 to-amber-300/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[1.7rem] border border-white/15 bg-[#111C32] p-2 shadow-2xl shadow-black/50">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem]">
                <Image
                  src="/prince-profile.png"
                  alt="Prince - Aspiring Data Analyst"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B14]/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-2xl font-bold text-white">Prince</p>
                  <p className="mt-1 text-sm text-blue-200">
                    Aspiring Data Analyst
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 rounded-xl border border-white/10 bg-[#111C32]/95 px-5 py-3 shadow-xl backdrop-blur-xl">
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Focused on
              </p>
              <p className="mt-1 text-sm font-semibold text-[#D9BD8A]">
                Learning · Building · Growing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Prince. Built with purpose.
      </footer>
    </main>
  );
}
