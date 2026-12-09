
"use client";

import { useState } from "react";

const services = [
  {
    number: "01",
    title: "Excel Data Services",
    subtitle: "Organize. Clean. Analyze.",
    description:
      "Professional spreadsheet support to organize data and create clear reports.",
    icon: "excel",
    features: [
      "Data Cleaning & Formatting",
      "Data Import & Organization",
      "Excel Formulas & Functions",
      "Pivot Tables & Pivot Charts",
      "Basic Excel Dashboards",
      "Developer Tab & Form Controls",
    ],
    color: "#21A366",
  },
  {
    number: "02",
    title: "Power Query & ETL",
    subtitle: "Transform Data Into Structure.",
    description:
      "Prepare datasets through data importing, cleaning and transformation.",
    icon: "query",
    features: [
      "Data Import",
      "Data Cleaning",
      "Data Transformation",
      "Remove Duplicates & Errors",
      "Column Management",
      "ETL Data Preparation",
    ],
    color: "#20B89A",
  },
  {
    number: "03",
    title: "Power BI Dashboard Services",
    subtitle: "Visualize. Understand. Explore.",
    description:
      "Create basic dashboards using charts, cards and clear visual layouts.",
    icon: "powerbi",
    features: [
      "Basic Dashboard Creation",
      "Data Visualization",
      "Charts & Cards",
      "Basic Data Modelling",
      "Report Layout & Formatting",
      "Business Data Presentation",
    ],
    color: "#F2C811",
  },
  {
    number: "04",
    title: "Data Entry & Digital Services",
    subtitle: "Reliable Digital Assistance.",
    description:
      "Assistance with online forms, document uploads and digital service tasks.",
    icon: "digital",
    features: [
      "Online Form Assistance",
      "Document Upload Support",
      "Digital Service Assistance",
      "Basic Data Entry",
      "CSC / Jan Seva Kendra Operations",
      "Digital Documentation Support",
    ],
    color: "#4DA3FF",
  },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
];

function ServiceIcon({ type }: { type: string }) {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]">
      <svg viewBox="0 0 64 64" className="h-8 w-8" fill="none">
        {type === "excel" && (
          <>
            <rect x="25" y="7" width="32" height="48" rx="4" fill="#217346" />
            <path d="M31 17H50M31 27H50M31 37H50M31 47H50" stroke="#8FD3A8" strokeWidth="3" />
            <rect x="7" y="19" width="30" height="30" rx="4" fill="#185C37" />
            <path d="M15 27L29 41M29 27L15 41" stroke="white" strokeWidth="4" strokeLinecap="round" />
          </>
        )}
        {type === "query" && (
          <>
            <rect x="7" y="9" width="50" height="46" rx="7" fill="#087E67" />
            <rect x="13" y="15" width="38" height="34" rx="3" fill="#D7F3EA" />
            <path d="M13 26H51M13 37H51M26 15V49M39 15V49" stroke="#159B7A" strokeWidth="2.5" />
            <path d="M35 31L43 37L35 43" stroke="#087E67" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {type === "powerbi" && (
          <>
            <rect x="9" y="34" width="10" height="21" rx="3" fill="#E6A700" />
            <rect x="25" y="23" width="11" height="32" rx="3" fill="#F2C811" />
            <rect x="42" y="9" width="12" height="46" rx="3" fill="#F2C811" />
          </>
        )}
        {type === "digital" && (
          <>
            <rect x="7" y="11" width="50" height="35" rx="5" stroke="#4DA3FF" strokeWidth="3" />
            <path d="M19 54H45M32 46V54" stroke="#4DA3FF" strokeWidth="3" strokeLinecap="round" />
            <path d="M19 28L28 36L44 20" stroke="#8CC5FF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function ServicesPage() {
  const [openService, setOpenService] = useState<string | null>(null);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080B14] text-[#F4F5F8]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080B14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-12 lg:px-20">
          <a href="/" className="text-xl font-bold tracking-wide">
            Prince<span className="text-[#4DA3FF]">.</span>
          </a>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`transition hover:text-[#4DA3FF] ${
                  link.name === "Services" ? "font-semibold text-[#4DA3FF]" : ""
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>
          <a
            href="/contact"
            className="rounded-full border border-[#D9BD8A]/50 px-5 py-2 text-sm font-semibold text-[#D9BD8A] transition hover:bg-[#D9BD8A] hover:text-[#080B14]"
          >
            Contact Me
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-16 md:px-12 lg:px-20">
        <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-[110px]" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-violet-500/10 blur-[110px]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#D9BD8A]">
            What I Can Do
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Professional
            <span className="block bg-gradient-to-r from-[#4DA3FF] to-[#9674FF] bg-clip-text text-transparent">
              Services & Solutions.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">
            Practical data, reporting and digital assistance services to organize information, simplify tasks and present data clearly.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:px-12 lg:px-20">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9BD8A]">
            What I Offer
          </p>
          <h2 className="mt-2 text-3xl font-bold">My Professional Services</h2>
          <p className="mt-2 text-sm text-slate-400">
            Select a service to explore its details.
          </p>
        </div>

        <div className="grid items-start gap-5 md:grid-cols-2">
          {services.map((service) => {
            const isOpen = openService === service.number;

            return (
              <article
                key={service.number}
                className={`rounded-2xl border bg-gradient-to-br from-[#111C32] to-[#0B1120] p-5 transition duration-300 ${
                  isOpen
                    ? "border-[#4DA3FF]/50 shadow-[0_15px_40px_rgba(77,163,255,0.08)]"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                <div className="flex items-center gap-4">
                  <ServiceIcon type={service.icon} />
                  <div className="min-w-0 flex-1">
                    <p
                      className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: service.color }}
                    >
                      {service.subtitle}
                    </p>
                    <h3 className="text-base font-bold leading-snug md:text-lg">
                      {service.title}
                    </h3>
                  </div>
                  <span className="text-xl font-light text-white/20">
                    {service.number}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-400">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setOpenService(isOpen ? null : service.number)
                  }
                  aria-expanded={isOpen}
                  className="mt-4 flex w-full items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-[#8CC5FF] transition hover:text-white"
                >
                  <span>{isOpen ? "Hide Details" : "View Details"}</span>
                  <span className="text-lg">{isOpen ? "−" : "+"}</span>
                </button>

                {isOpen && (
                  <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
                    <h4 className="mb-3 text-sm font-semibold text-white">
                      Services Include
                    </h4>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-slate-300"
                        >
                          <span
                            className="mt-0.5 font-bold"
                            style={{ color: service.color }}
                          >
                            ✓
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="/contact"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D9BD8A] hover:text-white"
                    >
                      Discuss This Service <span>→</span>
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* WORKING PROCESS */}
      <section className="border-y border-white/10 bg-[#0B1120] px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9BD8A]">
              My Approach
            </p>
            <h2 className="mt-3 text-3xl font-bold">How I Work</h2>
            <p className="mt-3 text-sm text-slate-400">
              A simple and organized approach to every task.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { no: "01", title: "Understand", text: "Understand your requirements and expected outcome." },
              { no: "02", title: "Prepare", text: "Review available information and organize the work." },
              { no: "03", title: "Execute", text: "Complete the task using appropriate tools." },
              { no: "04", title: "Deliver", text: "Present the completed work in a clear format." },
            ].map((step) => (
              <div key={step.no} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="text-2xl font-bold text-[#4DA3FF]/60">{step.no}</span>
                <h3 className="mt-3 font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative overflow-hidden px-6 py-20 md:px-12 lg:px-20">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9BD8A]">
            Let's Work Together
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Have a Task or Project in Mind?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-400">
            Let's discuss your requirements and explore how I can assist with your data, reporting or digital service needs.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-[#4DA3FF] to-[#9674FF] px-8 py-3.5 font-bold text-[#080B14] transition hover:scale-105"
          >
            Get in Touch →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#080B14] px-6 py-8 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <a href="/" className="text-lg font-bold">
              Prince<span className="text-[#4DA3FF]">.</span>
            </a>
            <p className="mt-1 text-xs text-slate-500">Data Analyst Portfolio</p>
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-sm text-slate-400">
            <a href="/" className="transition hover:text-[#4DA3FF]">Home</a>
            <a href="/about" className="transition hover:text-[#4DA3FF]">About</a>
            <a href="/skills" className="transition hover:text-[#4DA3FF]">Skills</a>
            <a href="/services" className="transition hover:text-[#4DA3FF]">Services</a>
            <a href="/projects" className="transition hover:text-[#4DA3FF]">Projects</a>
            <a href="/contact" className="transition hover:text-[#4DA3FF]">Contact</a>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Prince. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
