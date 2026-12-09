
"use client";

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

const skills = [
  { name: "Microsoft Excel", progress: 100 },
  { name: "Power Query & ETL", progress: 100 },
  { name: "Power BI", progress: 99 },
  { name: "SQL", progress: 80 },
  { name: "Python", progress: 10 },
  { name: "AI for Data Analytics", progress: 13 },
  { name: "Microsoft PowerPoint", progress: 100 },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-7 w-1 rounded-full bg-[#D9BD8A]" />
      <h2 className="text-xl font-bold uppercase tracking-wider text-white">
        {children}
      </h2>
      <div className="h-px flex-1 bg-white/15" />
    </div>
  );
}

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#080B14] text-[#F4F5F8]">

      {/* HEADER */}
      <header className="border-b border-white/10 bg-[#080B14]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-6 md:flex-row">
          <Link href="/" className="text-2xl font-extrabold tracking-wide">
            PRINCE<span className="text-[#D9BD8A]">.</span>
          </Link>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors hover:text-[#D9BD8A] ${
                  item.href === "/resume"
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

      {/* RESUME HERO */}
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-16">
        <div className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-[#D9BD8A]/20 bg-[#111C32] p-8 md:flex-row md:p-12">

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D9BD8A]">
              Professional Resume
            </p>

            <h1 className="text-5xl font-black tracking-wide text-white md:text-7xl">
              PRINCE
            </h1>

            <h2 className="mt-4 text-lg font-bold text-[#D9BD8A] md:text-xl">
              DATA ANALYST ASPIRANT
            </h2>

            <p className="mt-2 text-sm tracking-wide text-gray-300">
              CSC OPERATIONS & DIGITAL SERVICES
            </p>

            <p className="mt-6 max-w-2xl leading-7 text-gray-300">
              Detail-oriented and hardworking individual with practical
              experience in computer operations, digital documentation
              and data management at a Common Service Centre. Currently
              developing Data Analytics skills through Excel, Power Query,
              Power BI, SQL and Python.
            </p>

            <button
              onClick={() => window.print()}
              className="mt-8 rounded-full border border-[#D9BD8A] bg-[#D9BD8A] px-7 py-3 font-bold text-[#080B14] transition hover:bg-transparent hover:text-[#D9BD8A]"
            >
              Print / Save as PDF
            </button>
          </div>

          <div className="shrink-0">
            <img
              src="/prince-profile.png"
              alt="Prince profile photo"
              className="h-56 w-48 rounded-2xl border-2 border-[#D9BD8A]/50 object-cover shadow-2xl md:h-72 md:w-60"
            />
          </div>
        </div>
      </section>

      {/* RESUME CONTENT */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-20 md:grid-cols-3">

        {/* LEFT COLUMN */}
        <aside className="space-y-8">

          <div className="rounded-2xl border border-white/10 bg-[#111C32] p-6">
            <SectionTitle>Contact</SectionTitle>
            <div className="space-y-4 text-sm text-gray-300">
              <p>📍 Meerut, Uttar Pradesh, India</p>
              <p>💼 Data Analyst Aspirant</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111C32] p-6">
            <SectionTitle>Personal Details</SectionTitle>
            <div className="space-y-3 text-sm text-gray-300">
              <p><span className="text-white">Gender:</span> Male</p>
              <p><span className="text-white">Nationality:</span> Indian</p>
              <p><span className="text-white">Languages:</span> Hindi, English</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111C32] p-6">
            <SectionTitle>Key Strengths</SectionTitle>
            <ul className="space-y-3 text-sm text-gray-300">
              {[
                "Quick Learner",
                "Positive Attitude",
                "Good Communication",
                "Problem Solving",
                "Teamwork",
                "Adaptability",
                "Hardworking & Dedicated",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-[#D9BD8A]">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111C32] p-6">
            <SectionTitle>Certifications</SectionTitle>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>Microsoft Excel Certificate</li>
              <li>Power Query Certificate</li>
              <li>CSC / Jan Seva Kendra Certificate</li>
            </ul>
          </div>

        </aside>

        {/* RIGHT COLUMN */}
        <div className="space-y-8 md:col-span-2">

          {/* EDUCATION */}
          <div className="rounded-2xl border border-white/10 bg-[#111C32] p-6">
            <SectionTitle>Education</SectionTitle>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead>
                  <tr className="bg-[#D9BD8A] text-[#080B14]">
                    <th className="p-3">Qualification</th>
                    <th className="p-3">Board</th>
                    <th className="p-3">Year</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300">
                  <tr className="border-b border-white/10">
                    <td className="p-3">Intermediate (12th)</td>
                    <td className="p-3">UP Board</td>
                    <td className="p-3">2026</td>
                  </tr>
                  <tr>
                    <td className="p-3">High School (10th)</td>
                    <td className="p-3">UP Board</td>
                    <td className="p-3">2024</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs text-gray-400">
              Stream: Biology
            </p>
          </div>

          {/* SKILLS */}
          <div className="rounded-2xl border border-white/10 bg-[#111C32] p-6">
            <SectionTitle>Technical Skills</SectionTitle>

            <p className="mb-6 text-sm text-gray-400">
              The following percentages represent course progress, not
              professional proficiency.
            </p>

            <div className="space-y-5">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex justify-between gap-3 text-sm">
                    <span className="font-medium text-white">
                      {skill.name}
                    </span>
                    <span className="text-[#D9BD8A]">
                      {skill.progress}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#4DA3FF] to-[#9674FF]"
                      style={{ width: `${skill.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="text-sm text-gray-300">
                <span className="font-semibold text-white">Additional Tools:</span>
                {" "}Microsoft Word (Basic Knowledge), Developer Tab,
                Form Controls and Macros in Excel.
              </p>
            </div>
          </div>

          {/* PRACTICAL EXPERIENCE */}
          <div className="rounded-2xl border border-white/10 bg-[#111C32] p-6">
            <SectionTitle>Practical Experience</SectionTitle>

            <h3 className="text-lg font-bold text-white">
              CSC Operator / Data & Operations
            </h3>

            <p className="mt-2 text-sm text-[#D9BD8A]">
              Common Service Centre (CSC / Jan Seva Kendra)
            </p>

            <p className="mt-1 text-xs text-gray-400">
              2022 – Present
            </p>

            <ul className="mt-5 space-y-3 text-sm leading-6 text-gray-300">
              <li>• Handling online applications and digital documentation.</li>
              <li>• Organizing and maintaining digital records.</li>
              <li>• Working with Microsoft Excel for data entry and data organization.</li>
              <li>• Supporting customers with online public utility services.</li>
              <li>• Assisting with document uploads and verification processes.</li>
            </ul>
          </div>

          {/* PROFESSIONAL DEVELOPMENT */}
          <div className="rounded-2xl border border-white/10 bg-[#111C32] p-6">
            <SectionTitle>Professional Development</SectionTitle>

            <p className="text-sm leading-7 text-gray-300">
              Focused on building practical Data Analytics skills and
              developing a professional portfolio. Learning to transform
              raw data into organized information and meaningful reports
              using modern analytics tools.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "Data Cleaning",
                "Data Transformation",
                "Data Visualization",
                "SQL Queries",
                "Dashboard Development",
                "Digital Documentation",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#D9BD8A]/30 px-3 py-2 text-xs text-[#D9BD8A]"
                >
                  {item}
                </span>
              ))}
            </div>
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

          <Link
            href="/contact"
            className="text-sm font-semibold text-[#D9BD8A] hover:text-white"
          >
            Contact Me
          </Link>
        </div>
      </footer>

      {/* PRINT STYLES */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }

          header,
          footer,
          button {
            display: none !important;
          }

          main,
          section,
          aside,
          div {
            break-inside: avoid;
          }

          * {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>

    </main>
  );
}
