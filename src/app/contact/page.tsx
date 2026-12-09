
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

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#080B14] text-white">

      {/* HEADER */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-6 md:flex-row">

          <Link href="/" className="text-2xl font-extrabold">
            PRINCE<span className="text-[#D9BD8A]">.</span>
          </Link>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition hover:text-[#D9BD8A] ${
                  item.href === "/contact"
                    ? "font-bold text-[#D9BD8A]"
                    : "text-gray-300"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* CONTACT SECTION */}
      <section className="flex min-h-[75vh] items-center justify-center px-5 py-20">
        <div className="w-full max-w-4xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D9BD8A]">
              Get In Touch
            </p>

            <h1 className="text-4xl font-black md:text-6xl">
              Contact Me
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-gray-400">
              Feel free to contact me for professional opportunities
              and work-related enquiries.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* PHONE CARD */}
            <a
              href="tel:+918267085357"
              className="group flex items-center gap-5 rounded-2xl border border-[#D9BD8A]/25 bg-[#111C32] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#D9BD8A] hover:shadow-xl"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#D9BD8A]/10 text-[#D9BD8A]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="27"
                  height="27"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>

              <div>
                <p className="text-sm text-gray-400">Phone Number</p>
                <h2 className="mt-2 break-all text-lg font-bold text-white group-hover:text-[#D9BD8A]">
                  +91 8267085357
                </h2>
              </div>
            </a>

            {/* EMAIL CARD */}
            <a
              href="mailto:digitalseva8267@gmail.com"
              className="group flex items-center gap-5 rounded-2xl border border-[#D9BD8A]/25 bg-[#111C32] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#D9BD8A] hover:shadow-xl"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#D9BD8A]/10 text-[#D9BD8A]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="27"
                  height="27"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 7L2 7" />
                </svg>
              </div>

              <div>
                <p className="text-sm text-gray-400">Email Address</p>
                <h2 className="mt-2 break-all text-lg font-bold text-white group-hover:text-[#D9BD8A]">
                  digitalseva8267@gmail.com
                </h2>
              </div>
            </a>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center md:flex-row">

          <Link href="/" className="text-lg font-bold">
            PRINCE<span className="text-[#D9BD8A]">.</span>
          </Link>

          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Prince. All Rights Reserved.
          </p>

        </div>
      </footer>

    </main>
  );
}
