
type Skill = {
  name: string;
  icon: string;
  status: string;
  description: string;
  tags: string[];
};

const skills: Skill[] = [
  {
    name: "Microsoft Excel",
    icon: "excel",
    status: "Course Completed",
    description: "Data cleaning, formulas, Pivot Tables, charts, basic dashboards, Developer Tab, Form Controls and Macros.",
    tags: ["Data Cleaning", "Pivot Tables", "Dashboards", "Macros"],
  },
  {
    name: "Power Query",
    icon: "query",
    status: "Course Completed",
    description: "Data import, cleaning, transformation and ETL workflows.",
    tags: ["Import", "Cleaning", "Transformation", "ETL"],
  },
  {
    name: "Power BI",
    icon: "powerbi",
    status: "99% Course Progress",
    description: "Basic dashboards, visualizations and data modelling concepts.",
    tags: ["Dashboards", "Visualizations", "Data Modelling"],
  },
  {
    name: "SQL",
    icon: "sql",
    status: "80% Course Progress",
    description: "SQL queries, filtering, sorting, joins and data retrieval.",
    tags: ["SELECT", "WHERE", "JOINS", "ORDER BY"],
  },
  {
    name: "Python",
    icon: "python",
    status: "10% Course Progress",
    description: "Currently learning Python fundamentals and programming concepts.",
    tags: ["Python Basics", "Strings", "Programming"],
  },
  {
    name: "AI for Data Analytics",
    icon: "ai",
    status: "13% Course Progress",
    description: "Learning how AI tools can support data analytics workflows.",
    tags: ["AI Tools", "Data Analytics"],
  },
  {
    name: "Microsoft PowerPoint",
    icon: "powerpoint",
    status: "Course Completed",
    description: "Presentation creation, slide formatting and visual communication.",
    tags: ["Presentations", "Slide Design"],
  },
  {
    name: "Microsoft Word",
    icon: "word",
    status: "Basic Knowledge",
    description: "Basic document creation and formatting.",
    tags: ["Documents", "Formatting"],
  },
  {
    name: "CSC / Jan Seva Kendra",
    icon: "csc",
    status: "Practical Operations",
    description: "Digital service centre operations, online forms and citizen service assistance.",
    tags: ["Online Forms", "Digital Services", "CSC Operations"],
  },
];

function SkillLogo({
  icon,
  large = false,
}: {
  icon: string;
  large?: boolean;
}) {
  const size = large ? "h-20 w-20" : "h-16 w-16";

  return (
    <div className={`flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-2`}>
      <svg viewBox="0 0 100 100" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        {icon === "excel" && (
          <>
            <rect x="32" y="9" width="57" height="76" rx="5" fill="#217346" />
            <rect x="42" y="19" width="37" height="11" rx="2" fill="#33A06F" />
            <rect x="42" y="35" width="37" height="11" rx="2" fill="#107C41" />
            <rect x="42" y="51" width="37" height="11" rx="2" fill="#33A06F" />
            <rect x="42" y="67" width="37" height="11" rx="2" fill="#107C41" />
            <rect x="8" y="25" width="52" height="52" rx="5" fill="#185C37" />
            <path d="M21 38 L29 50 L21 64 M43 38 L35 50 L43 64" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        )}

        {icon === "query" && (
          <>
            <rect x="13" y="15" width="74" height="70" rx="8" fill="#087E67" />
            <rect x="20" y="22" width="60" height="56" rx="4" fill="#D7F3EA" />
            <path d="M20 40 H80 M20 59 H80 M40 22 V78 M60 22 V78" stroke="#159B7A" strokeWidth="3" />
            <path d="M57 44 L70 57 L57 70" stroke="#087E67" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        )}

        {icon === "powerbi" && (
          <>
            <path d="M13 82 V55 Q13 48 20 48 H26 Q33 48 33 55 V82Z" fill="#F2C811" />
            <path d="M37 82 V34 Q37 27 44 27 H50 Q57 27 57 34 V82Z" fill="#E6A700" />
            <path d="M61 82 V17 Q61 10 68 10 H74 Q81 10 81 17 V82Z" fill="#F2C811" />
            <path d="M9 84 H88" stroke="#D9BD8A" strokeWidth="4" strokeLinecap="round" />
          </>
        )}

        {icon === "sql" && (
          <>
            <path d="M17 25 C17 12 83 12 83 25 V73 C83 86 17 86 17 73Z" fill="#1675B9" />
            <ellipse cx="50" cy="25" rx="33" ry="12" fill="#48A8E0" stroke="#A7DBF5" strokeWidth="3" />
            <path d="M17 42 C17 55 83 55 83 42 M17 59 C17 72 83 72 83 59" stroke="#8BD0F0" strokeWidth="3" fill="none" />
            <text x="50" y="54" textAnchor="middle" fontSize="22" fontWeight="900" fill="white">SQL</text>
          </>
        )}

        {icon === "python" && (
          <>
            <path d="M48 10 H34 Q19 10 19 25 V43 Q19 52 30 52 H50 V35 H65 V25 Q65 10 48 10Z" fill="#3776AB" />
            <circle cx="34" cy="23" r="3" fill="white" />
            <path d="M52 90 H66 Q81 90 81 75 V57 Q81 48 70 48 H50 V65 H35 V75 Q35 90 52 90Z" fill="#FFD43B" />
            <circle cx="66" cy="77" r="3" fill="#3776AB" />
          </>
        )}

        {icon === "ai" && (
          <>
            <circle cx="50" cy="50" r="43" fill="#211A45" stroke="#9674FF" strokeWidth="3" />
            <path d="M50 18 L27 37 L23 63 L43 80 L50 75 L57 80 L77 63 L73 37Z" stroke="#4DA3FF" strokeWidth="2.5" fill="none" />
            <path d="M50 18 V75 M27 37 L73 37 M23 63 L77 63 M27 37 L50 52 L73 37 M23 63 L50 52 L77 63" stroke="#9674FF" strokeWidth="2" />
            <circle cx="50" cy="18" r="4" fill="#D9BD8A" />
            <circle cx="27" cy="37" r="4" fill="#4DA3FF" />
            <circle cx="73" cy="37" r="4" fill="#4DA3FF" />
            <circle cx="23" cy="63" r="4" fill="#D9BD8A" />
            <circle cx="77" cy="63" r="4" fill="#D9BD8A" />
            <circle cx="50" cy="52" r="5" fill="#9674FF" />
          </>
        )}

        {icon === "powerpoint" && (
          <>
            <rect x="38" y="12" width="51" height="69" rx="5" fill="#C43E1C" />
            <path d="M56 23 L76 23 V66 H56Z" fill="#F5A087" />
            <rect x="10" y="23" width="54" height="54" rx="6" fill="#B7472A" />
            <text x="37" y="60" textAnchor="middle" fontSize="35" fontWeight="bold" fill="white">P</text>
          </>
        )}

        {icon === "word" && (
          <>
            <rect x="33" y="10" width="55" height="78" rx="5" fill="#185ABD" />
            <path d="M48 22 H76 M48 32 H76 M48 42 H76 M48 52 H76" stroke="#8DB8F4" strokeWidth="4" />
            <rect x="9" y="26" width="51" height="50" rx="5" fill="#103F91" />
            <path d="M19 39 L25 64 L34 47 L42 64 L50 39" fill="none" stroke="white" strokeWidth="5" strokeLinejoin="round" />
          </>
        )}

        {icon === "csc" && (
          <>
            <circle cx="50" cy="50" r="44" fill="#F5F5F5" stroke="#D9BD8A" strokeWidth="4" />
            <path d="M15 34 Q50 7 85 34" fill="none" stroke="#F28C28" strokeWidth="8" />
            <path d="M15 66 Q50 93 85 66" fill="none" stroke="#168B55" strokeWidth="8" />
            <text x="50" y="51" textAnchor="middle" fontSize="25" fontWeight="900" fill="#183A68">CSC</text>
            <text x="50" y="63" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#183A68">JAN SEVA KENDRA</text>
          </>
        )}
      </svg>
    </div>
  );
}

const categories = [
  {
    title: "Data Analytics Tools",
    subtitle: "Tools for data preparation, analysis and reporting.",
    items: ["Microsoft Excel", "Power Query", "Power BI", "SQL"],
  },
  {
    title: "Programming & AI",
    subtitle: "My current learning journey in programming and AI.",
    items: ["Python", "AI for Data Analytics"],
  },
  {
    title: "Microsoft Office",
    subtitle: "Productivity and presentation tools.",
    items: ["Microsoft PowerPoint", "Microsoft Word"],
  },
  {
    title: "Digital Services",
    subtitle: "Practical digital service centre operations.",
    items: ["CSC / Jan Seva Kendra"],
  },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
];

export default function SkillsPage() {
  const featuredSkills = skills.filter((skill) =>
    [
      "Microsoft Excel",
      "Power Query",
      "Power BI",
      "SQL",
      "Python",
      "AI for Data Analytics",
      "CSC / Jan Seva Kendra",
    ].includes(skill.name)
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[#080B14] text-[#F4F5F8]">
      {/* HEADER AND NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080B14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-12 lg:px-20">
          <a href="/" className="text-xl font-bold tracking-wide">
            <span className="text-white">Prince</span>
            <span className="text-[#4DA3FF]">.</span>
          </a>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`transition hover:text-[#4DA3FF] ${
                  link.name === "Skills"
                    ? "font-semibold text-[#4DA3FF]"
                    : ""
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
      <section className="relative border-b border-white/10 px-6 pb-14 pt-24 md:px-12 lg:px-20">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-[110px]" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-violet-500/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#D9BD8A]">
            Skills & Expertise
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Turning Skills Into
            <span className="block bg-gradient-to-r from-[#4DA3FF] to-[#9674FF] bg-clip-text text-transparent">
              Data-Driven Value.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
            Explore the tools, technologies and digital capabilities I am learning and working with on my Data Analyst journey.
          </p>
        </div>
      </section>

      {/* TOOLKIT LOGOS */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:px-12 lg:px-20">
        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9BD8A]">
            My Toolkit
          </p>
          <h2 className="mt-2 text-2xl font-bold">Tools & Technologies</h2>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
          {featuredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group flex flex-col items-center rounded-2xl border border-white/10 bg-gradient-to-b from-[#111C32] to-[#0B1120] px-2 py-5 text-center transition duration-300 hover:-translate-y-1 hover:border-[#4DA3FF]/50"
            >
              <SkillLogo icon={skill.icon} large />
              <p className="mt-3 text-xs font-semibold leading-5 text-slate-200">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MY SKILLS */}
      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-12 lg:px-20">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9BD8A]">
            Technical Profile
          </p>
          <h2 className="mt-2 text-3xl font-bold">My Skills</h2>
          <p className="mt-3 text-sm text-slate-400">
            My tools, current learning progress and practical capabilities.
          </p>
        </div>

        {categories.map((category) => {
          const categorySkills = skills.filter((skill) =>
            category.items.includes(skill.name)
          );

          return (
            <div key={category.title} className="mb-14">
              <div className="mb-6">
                <h3 className="text-xl font-bold md:text-2xl">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {categorySkills.map((skill) => (
                  <article
                    key={skill.name}
                    className="group rounded-2xl border border-white/10 bg-gradient-to-br from-[#111C32] to-[#0B1120] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#4DA3FF]/50 hover:shadow-[0_15px_45px_rgba(77,163,255,0.10)]"
                  >
                    <div className="mb-6 flex items-center gap-4">
                      <SkillLogo icon={skill.icon} />
                      <div>
                        <h4 className="text-lg font-bold">{skill.name}</h4>
                        <p className="mt-1 text-xs font-medium text-[#D9BD8A]">
                          {skill.status}
                        </p>
                      </div>
                    </div>

                    <p className="min-h-[85px] text-sm leading-7 text-slate-400">
                      {skill.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {skill.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* BOTTOM CTA */}
      <section className="border-t border-white/10 bg-[#0B1120] px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9BD8A]">
            Always Learning
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Building Skills. Creating Value.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-400">
            My goal is to continuously improve my analytical, technical and problem-solving abilities through learning and practical projects.
          </p>
          <a
            href="/projects"
            className="mt-8 inline-flex rounded-full border border-[#4DA3FF]/50 bg-[#4DA3FF]/10 px-7 py-3 font-semibold text-[#8CC5FF] transition hover:bg-[#4DA3FF]/20"
          >
            Explore My Projects →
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
            <p className="mt-1 text-xs text-slate-500">
              Data Analyst Portfolio
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-slate-400">
            <a href="/" className="transition hover:text-[#4DA3FF]">Home</a>
            <a href="/about" className="transition hover:text-[#4DA3FF]">About</a>
            <a href="/skills" className="transition hover:text-[#4DA3FF]">Skills</a>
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
