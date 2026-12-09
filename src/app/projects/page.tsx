
import Link from "next/link";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Resume", href: "/resume" },
  { name: "Certifications", href: "/certifications" },
  { name: "Contact", href: "/contact" },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#080B14] text-[#F4F5F8]">

      {/* HEADER */}
      <header className="border-b border-white/10 bg-[#080B14]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-6 md:flex-row">

          <Link href="/" className="text-2xl font-extrabold tracking-wide">
            <span className="text-white">PRINCE</span>
            <span className="text-[#D9BD8A]">.</span>
          </Link>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-[#D9BD8A] ${
                  item.href === "/projects"
                    ? "text-[#D9BD8A]"
                    : "text-gray-300"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

        </div>
      </header>

      {/* PROJECTS SECTION */}
      <section className="flex min-h-[75vh] items-center justify-center px-5 py-20">

        <div className="w-full max-w-5xl rounded-3xl border border-[#D9BD8A]/30 bg-[#111C32] px-5 py-20 text-center shadow-[0_20px_80px_rgba(0,0,0,0.35)] sm:px-10 md:py-24">

          {/* MOBILE ICON */}
          <div className="mb-8 flex justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#D9BD8A"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="2" width="14" height="20" rx="2" />
              <path d="M11 18h2" />
            </svg>
          </div>

          {/* UPCOMING SOON */}
          <h1 className="text-4xl font-black leading-tight tracking-wide text-white sm:text-5xl md:text-7xl">
            UPCOMING SOON
          </h1>

          {/* GOLDEN LINE */}
          <div className="mx-auto mt-8 h-1 w-28 rounded-full bg-[#D9BD8A]" />

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#080B14] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center md:flex-row">

          <Link href="/" className="text-lg font-bold tracking-wide">
            PRINCE<span className="text-[#D9BD8A]">.</span>
          </Link>

          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Prince. All Rights Reserved.
          </p>

          <Link
            href="/contact"
            className="text-sm font-semibold text-[#D9BD8A] transition-colors hover:text-white"
          >
            Contact Me
          </Link>

        </div>
      </footer>

    </main>
  );
}
