import Image from "next/image";

const skillGroups = [
  {
    title: "Frontend",
    items: ["React", "TypeScript", "JavaScript (ES6+)", "Redux", "Redux-Saga", "React Query", "Remix", "Material-UI", "Tailwind CSS", "HTML5", "CSS3", "PWA", "Micro-frontends"],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "NestJS", "Express", "MongoDB", "REST APIs", "GraphQL", "WebSockets", "OAuth 2.0 / OIDC", "RBAC"],
  },
  {
    title: "Shopify & Commerce",
    items: ["Shopify Custom Apps", "Shopify CLI", "Hydrogen", "Liquid", "Storefront API", "Admin API", "Webhooks", "Theme Development"],
  },
  {
    title: "Testing, DevOps & Tools",
    items: ["Jest", "React Testing Library", "Cypress", "Playwright", "Docker", "GitHub Actions", "Jenkins", "AWS", "Cloudflare Workers", "Webpack", "Git"],
  },
];

const clientProjects = [
  {
    name: "Geekay Bikes",
    type: "Shopify Store",
    url: "https://geekaybikes.com/",
    image: "/projects/geekay-bikes.png",
  },
  {
    name: "Sophie & Toffee",
    type: "Shopify Store",
    url: "https://sophieandtoffee.com/",
    image: "/projects/sophie-toffee.png",
  },
  {
    name: "Aakruti",
    type: "Shopify Store",
    url: "https://aakruti.shop/",
    image: "/projects/aakruti.png",
  },
  {
    name: "Minizmo",
    type: "Shopify Store",
    url: "https://www.minizmo.com/",
    image: "/projects/minizmo.png",
  },
  {
    name: "Shield Shop",
    type: "Shopify Store",
    url: "https://shieldshop.in/",
    image: "/projects/shieldshop.png",
  },
  {
    name: "Zeeoma Luxury",
    type: "Shopify Store",
    url: "https://www.zeeomaluxury.com/",
    image: "/projects/zeeomaluxury.png",
  },
];

const klocSkills = [
  "Shopify",
  "Hydrogen",
  "React",
  "Node.js",
  "Shopify Custom Apps",
  "Remix",
  "Liquid",
  "JavaScript",
  "TypeScript",
  "GraphQL",
  "Tailwind CSS",
  "HTML",
  "CSS",
  "jQuery",
  "AJAX",
  "REST APIs",
  "Shopify CLI",
  "Shopify Admin",
  "App Integration",
  "Theme Development",
  "Theme Customization",
  "Storefront Development",
  "Responsive Design",
  "Git",
  "GitHub",
];

const manicSkills = [
  "Shopify",
  "Liquid",
  "HTML",
  "CSS",
  "JavaScript",
  "jQuery",
  "Responsive Design",
];

export default function Home() {
  return (
    <main className="overflow-hidden px-6 md:px-16">
      {/* Navbar */}
      <nav className="flex items-center justify-between py-8">
        <h2 className="text-xl font-bold tracking-tight">
          DEVANANTH.
        </h2>

        <div className="hidden gap-6 text-sm text-white/70 md:flex">
          <a
            href="#about"
            className="transition hover:text-white"
          >
            About
          </a>

          <a
            href="#skills"
            className="transition hover:text-white"
          >
            Skills
          </a>

          <a
            href="#work"
            className="transition hover:text-white"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="transition hover:text-white"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex min-h-[85vh] flex-col justify-center">
        <p className="mb-5 animate-pulse text-sm tracking-[0.2em] text-white/50">
          HELLO, I&apos;M
        </p>

        <h1 className="max-w-5xl text-5xl font-bold tracking-tight md:text-8xl">
          <span className="block transition duration-500 hover:translate-x-2">
            Devananth S
          </span>

          <span className="block text-white/50 transition duration-500 hover:text-white">
            Full Stack Developer.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-white/60">
          Building web applications end to end with React, TypeScript,
          Node.js, NestJS and MongoDB, plus Shopify apps and headless storefronts.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#work"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition duration-300 hover:-translate-y-1 hover:scale-105"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/20 px-6 py-3 text-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-t border-white/10 py-24"
      >
        <p className="mb-6 text-sm tracking-[0.2em] text-white/50">
          ABOUT ME
        </p>

        <h2 className="max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">
          Full stack developer building reliable, fast web applications
          from UI to API.
        </h2>

        <p className="mt-8 max-w-2xl leading-8 text-white/60">
          7+ years building production web applications. I work across the
          stack with React, TypeScript, Redux, Node.js, NestJS and MongoDB,
          and I build Shopify custom apps and headless storefronts with
          Hydrogen. I care about clean architecture, performance (60%
          faster load times on past projects), testing and working closely
          with backend, design and client teams.
        </p>

        <div className="mt-12 grid max-w-3xl grid-cols-3 gap-6">
          {[
            ["7+", "Years experience"],
            ["3", "Companies"],
            ["60%", "Faster load times"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-3xl font-semibold md:text-4xl">{value}</p>
              <p className="mt-2 text-sm text-white/50">{label}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-white/50">
          Based in Bengaluru & Coimbatore, India · Open to relocation and remote.
        </p>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="border-t border-white/10 py-24"
      >
        <p className="mb-10 text-sm tracking-[0.2em] text-white/50">
          SKILLS
        </p>

        <div className="grid max-w-6xl gap-10 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-lg font-semibold text-white/80">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white hover:text-black"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-white/10 py-24">
        <p className="mb-10 text-sm tracking-[0.2em] text-white/50">
          EXPERIENCE
        </p>

        <div className="space-y-16">
          {/* Healthfab */}
          <div className="grid gap-4 md:grid-cols-[200px_1fr]">
            <p className="text-sm text-white/50">
              SEP 2026 — PRESENT
            </p>

            <div>
              <h3 className="text-2xl font-semibold">
                Custom Software Engineer (Full Stack)
              </h3>

              <p className="mt-2 text-white/50">
                Healthfab Private Limited · Bengaluru, India
              </p>

              <p className="mt-5 max-w-2xl leading-8 text-white/60">
                Building a full-stack Shopify app with MoEngage integration
                using React, Redux, Node.js and NestJS, including an admin
                dashboard with authentication and a security lock, REST APIs
                and Jest/React Testing Library tests.
              </p>
            </div>
          </div>

          {/* KLOC */}
          <div className="grid gap-4 md:grid-cols-[200px_1fr]">
            <p className="text-sm text-white/50">
              MAR 2022 — MAY 2026
            </p>

            <div>
              <h3 className="text-2xl font-semibold">
                Software Engineer
              </h3>

              <p className="mt-2 text-white/50">
                KLOC Technologies Pvt. Ltd. · Bengaluru, India
              </p>

              <p className="mt-5 max-w-2xl leading-8 text-white/60">
                Building and customizing Shopify ecommerce experiences,
                including theme development, Liquid customization, frontend
                implementation, Hydrogen-based headless storefronts, API
                integration, app integration, and responsive storefront
                development.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {klocSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/60 transition hover:border-white/40 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Manic Media */}
          <div className="grid gap-4 md:grid-cols-[200px_1fr]">
            <p className="text-sm text-white/50">
              JUN 2019 — FEB 2022
            </p>

            <div>
              <h3 className="text-2xl font-semibold">
                Junior Software Engineer
              </h3>

              <p className="mt-2 text-white/50">
                Manic Media · Coimbatore, India
              </p>

              <p className="mt-5 max-w-2xl leading-8 text-white/60">
                Developed and customized Shopify storefronts using Liquid
                and frontend technologies. Worked on theme customization,
                design implementation, app setup, custom features, and
                responsive ecommerce experiences.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {manicSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/60 transition hover:border-white/40 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section
        id="projects"
        className="border-t border-white/10 py-24"
      >
        <p className="mb-10 text-sm tracking-[0.2em] text-white/50">
          FEATURED PROJECTS
        </p>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <div className="relative h-[400px] overflow-hidden md:h-[520px]">
              <Image
                src="/projects/mercer-media.png"
                alt="Mercer Media Hydrogen Project"
                fill
                className="object-cover object-top transition duration-700 group-hover:scale-105"
                priority
              />
            </div>
          </div>

          <div>
            <p className="text-sm tracking-[0.15em] text-white/50">
              SHOPIFY HYDROGEN · HEADLESS COMMERCE
            </p>

            <h2 className="mt-4 text-4xl font-semibold md:text-6xl">
              Mercer Media
              <span className="block text-white/50">
                Hydrogen Commerce.
              </span>
            </h2>

            <p className="mt-8 max-w-xl leading-8 text-white/60">
              A headless ecommerce project built with Shopify Hydrogen and
              modern React technologies, focused on creating a fast and
              modern shopping experience.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Shopify Hydrogen",
                "React",
                "Remix",
                "GraphQL",
                "Tailwind CSS",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/60 transition hover:border-white/50 hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://mercermedia-hydrogen.devananth05550.workers.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition duration-300 hover:-translate-y-1 hover:scale-105"
              >
                Live Demo ↗
              </a>

              <a
                href="https://github.com/Devananth-S/mercermedia-hydrogen"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-6 py-3 text-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
              >
                View Code ↗
              </a>
            </div>
          </div>
        </div>

        <div className="mt-24 rounded-2xl border border-white/10 bg-white/5 p-8 md:p-12">
          <p className="text-sm tracking-[0.15em] text-white/50">
            FULL STACK · CUSTOMER ENGAGEMENT
          </p>

          <h2 className="mt-4 text-4xl font-semibold md:text-6xl">
            Engage
            <span className="block text-white/50">
              Customer Engagement Platform.
            </span>
          </h2>

          <p className="mt-8 max-w-2xl leading-8 text-white/60">
            A campaign platform with an authenticated dashboard, Shopify
            webhooks, scheduled campaigns and email, SMS, WhatsApp and push
            notification channels. Containerised with Docker and deployed on
            Render.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Python", "FastAPI", "SQLite", "JavaScript", "Docker"].map(
              (tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/60 transition hover:border-white/50 hover:text-white"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://engage-crm.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition duration-300 hover:-translate-y-1 hover:scale-105"
            >
              Live Demo ↗
            </a>

            <a
              href="https://github.com/Devananth-S/Engage-App"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-6 py-3 text-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
            >
              View Code ↗
            </a>
          </div>

          <p className="mt-6 text-sm text-white/40">
            Demo login: demo / Demo@2026 (free hosting, first load may take
            up to a minute)
          </p>
        </div>
      </section>

      {/* Selected Work */}
      <section
        id="work"
        className="border-t border-white/10 py-24"
      >
        <p className="mb-6 text-sm tracking-[0.2em] text-white/50">
          SELECTED WORK
        </p>

        <h2 className="max-w-3xl text-4xl font-semibold md:text-6xl">
          Ecommerce experiences
          <span className="block text-white/50">
            I&apos;ve helped build.
          </span>
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {clientProjects.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition duration-500 hover:-translate-y-2 hover:border-white/40 hover:bg-white/5"
            >
              <div className="relative h-[280px] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover object-top transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

                <div className="absolute right-5 top-5 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-lg text-black opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  ↗
                </div>
              </div>

              <div className="p-6">
                <p className="text-xs tracking-[0.15em] text-white/40">
                  {project.type}
                </p>

                <h3 className="mt-3 text-2xl font-semibold transition duration-300 group-hover:translate-x-1">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm text-white/40">
                  View live website
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-white/10 py-24"
      >
        <p className="text-sm tracking-[0.2em] text-white/50">
          CONTACT
        </p>

        <h2 className="mt-6 max-w-4xl text-4xl font-semibold md:text-6xl">
          Let&apos;s build something great.
        </h2>

        <div className="mt-10 flex flex-col gap-4 text-white/70">
          <a
            href="mailto:devananth05550@gmail.com"
            className="w-fit transition duration-300 hover:translate-x-2 hover:text-white"
          >
            devananth05550@gmail.com ↗
          </a>

          <a
            href="https://github.com/Devananth-S"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit transition duration-300 hover:translate-x-2 hover:text-white"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/devananth-s/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit transition duration-300 hover:translate-x-2 hover:text-white"
          >
            LinkedIn ↗
          </a>
        </div>

        <p className="mt-24 border-t border-white/10 pt-8 text-sm text-white/30">
          © {new Date().getFullYear()} Devananth S. All rights reserved.
        </p>
      </section>
    </main>
  );
}
