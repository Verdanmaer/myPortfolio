import { ArrowDown, ArrowUpRight, Mail } from "lucide-react"
import githubIcon from "./assets/github.svg"
import { motion } from "framer-motion"

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio built with React and TypeScript, using Vite and Tailwind CSS. Designed to present my experience, skills, and projects in a clean, responsive layout.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/Verdanmaer/myPortfolio",
    className: "md:-mt-16 md:mb-16",
    icon: "favicon-av.ico",
  },
  {
    title: "Write It Out",
    description:
      "A distraction-free desktop writing app where text gradually disappears as you type, encouraging continuous writing instead of stopping to edit. Built with Electron, React, TypeScript, and Vite.",
    tech: ["Electron", "React", "TypeScript", "Vite"],
    githubUrl: "https://github.com/Verdanmaer/Write-It-Out",
    className: "",
    icon: "write-it-out.ico",
  },
]

function ProfileImage() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-muted flex items-center justify-center">
      <img
        src="/images/profile.webp"
        alt="Portrait of me"
        className="rounded-2xl"
        fetchPriority="high"
      />
    </div>
  )
}

const skills = [
  "PHP",
  "React",
  "TypeScript",
  "SQL",
  "MariaDB",
  "RabbitMQ",
  "Docker",
  "Git",
  "Linux",
]

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="font-semibold tracking-tight">
            Adam Verner
          </a>

          <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#about" className="transition hover:text-foreground">
              About
            </a>
            <a href="#projects" className="transition hover:text-foreground">
              Projects
            </a>
            <a href="#experience" className="transition hover:text-foreground">
              Experience
            </a>
            <a href="#contact" className="transition hover:text-foreground">
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full border px-4 py-2 text-sm font-medium transition hover:bg-muted"
          >
            Let's talk
          </a>
        </nav>
      </header>

      <main>
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex min-h-screen items-center"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
            <div className="grid items-center gap-6 md:gap-12 md:grid-cols-2">
              <div>
                <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-6xl">
                  Web development
                  <span className="text-muted-foreground">
                    {" "}
                    from frontend to backend.
                  </span>
                </h1>

                <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground text-right">
                  I'm Adam, a fullstack developer from Czechia. I build web
                  applications, explore new ideas, and enjoy understanding
                  what's happening behind the scenes.
                </p>
              </div>

              <div className="flex justify-center md:justify-end">
                <ProfileImage />
              </div>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-80"
                >
                  View my work
                  <ArrowDown className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition hover:bg-muted"
                >
                  Get in touch
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="about"
          className="border-t"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto grid max-w-6xl gap-16 px-6 py-12 md:grid-cols-2 md:py-32">
            <div className="flex flex-col justify-between">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl skew-x-[-16deg]">
                Always eager to learn
              </h2>
              <p className="mb-4 text-2xl font-medium uppercase tracking-[0.2em] text-muted-foreground md:px-8">
                About me
              </p>
            </div>

            <div className="space-y-6 text-muted-foreground">
              <p>
                I work across the stack, from building user interfaces to
                working on the backend and databases. I enjoy seeing how
                different parts of an application come together and making sure
                they work well together.
              </p>

              <p className="text-right">
                I'm always curious about how things work, so I'm often trying
                new ideas, experimenting with different tools and learning
                something along the way.
              </p>

              <div className="flex flex-wrap gap-2 pt-4">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border px-3 py-1.5 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="projects"
          className="border-t"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-32">
            <div className="mb-8 md:mb-16 text-right mr-12">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Selected work
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Projects
              </h2>
            </div>

            <div className="grid gap-6 md:gap-16 lg:gap-32 md:grid-cols-2">
              {projects.map((project) => (
                <a
                  key={project.title}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${project.className}`}
                >
                  <article className="flex min-h-[320px] h-full flex-col justify-between rounded-2xl border p-6 transition duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
                    <div>
                      <div className="mb-8 flex h-12 w-12 items-center justify-center text-sm font-semibold">
                        <img
                          src={project.icon}
                          alt="Favicon"
                          className="h-full w-full object-cover rounded-lg"
                        />
                      </div>

                      <h3 className="text-xl font-semibold">{project.title}</h3>

                      <p className="mt-3 leading-7 text-muted-foreground">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-8">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex items-center gap-2 text-sm font-medium">
                        <span>View on GitHub</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-1"
                        >
                          ↗
                        </span>
                      </div>
                    </div>
                  </article>
                </a>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="experience"
          className="border-t"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-32">
            <div className="mb-8 md:mb-16">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Background
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Experience
              </h2>
            </div>

            <div className="border-t">
              <div className="grid justify-items-end gap-4 border-b py-8 md:grid-cols-[200px_1fr]">
                <div className="md:col-start-2">
                  <h3 className="text-lg font-semibold">
                    Fullstack Developer - R2B2 a.s.
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    PHP · SQL · React · TypeScript
                  </p>
                  <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
                    Developed and extended a PHP backend, including asynchronous
                    processing. Worked with MariaDB and ClickHouse for database
                    management and statistical data processing. Contributed to
                    the React/TypeScript frontend and participated in
                    introducing AI into the development process.
                  </p>
                </div>

                <p className="text-sm text-muted-foreground md:col-start-3">
                  April 2025 - May 2026
                </p>
              </div>

              <div className="grid gap-4 border-b py-8 md:grid-cols-[180px_1fr]">
                <p className="text-sm text-muted-foreground">
                  June 2022 - May 2024
                </p>

                <div>
                  <h3 className="text-lg font-semibold">
                    Junior Fullstack Developer - R2B2 a.s.
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    HTML · CSS · React · TypeScript · PHP · SQL
                  </p>
                  <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
                    Developed and maintained a PHP and React web application,
                    including database migrations, SQL queries, and integration
                    with external APIs. Contributed to a UI/UX redesign by
                    translating Figma designs into React components.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="contact"
          className="border-t"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-32">
            <div className="max-w-3xl">
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Have a project in mind?
              </h2>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                I'm open to discussing new opportunities, interesting projects,
                and collaborations.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="mailto:verneradam618@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-80"
                >
                  <Mail className="h-4 w-4" />
                  verneradam618@gmail.com
                </a>
                <a
                  href="https://github.com/Verdanmaer"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition hover:bg-muted"
                >
                  <img src={githubIcon} alt="" className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/adam-verner-574631230/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition hover:bg-muted"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8 text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} Adam Verner</span>
          <span>Built with React & TypeScript</span>
        </div>
      </footer>
    </div>
  )
}

export default App
