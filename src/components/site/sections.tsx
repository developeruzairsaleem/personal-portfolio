import Image from "next/image";
import { EXPERIENCE, NAME, PROJECTS, SKILLS } from "@/app/resume/resume-data";
import { HIRE_HREF } from "@/app/service-contact";
import { EMAIL, GithubIcon, LINKS, LinkedinIcon } from "@/app/site-chrome";
import { TrackedLink } from "@/app/tracked-link";
import { Asterisk, SkillIcon } from "./skill-icon";

// Everything about the jobs, projects and skills is read from resume-data.ts,
// so this page, the resume page, the PDF and the Word file always agree.

/** The two lines of the big title. Together they are HEADLINE from resume-data.ts. */
export const TITLE_LINES = ["Full Stack", "AI Engineer"] as const;

/** "Sep 2025 – Present" reads "Sep 2025 to Present" here: no dashes in page copy. */
export const plainDates = (dates: string) => dates.replace(/\s*–\s*/g, " to ");

/** Resume bullets mark their key result as **bold**. */
function renderBold(text: string) {
  return text.split("**").map((seg, i) => (i % 2 === 1 ? <strong key={i}>{seg}</strong> : seg));
}

// Skill lines such as "function calling" start with a capital on this page.
// These two are product names that are written in lower case.
const LOWERCASE_NAMES = new Set(["n8n", "pytest"]);

// Three figures from the resume, shown beside the photo.
const STATS = [
  { value: "4", label: "Years of Experience" },
  { value: "~3,000", label: "Invoices Handled a Month" },
  { value: "~30", label: "SaaS Businesses Connected" },
];

// A real screenshot for each project, keyed by the project's name in resume-data.ts.
const SHOTS: Record<string, { src: string; width: number; height: number; alt: string }> = {
  "Crypto AML Investigator": { src: "/images/projects/aml.jpg", width: 1280, height: 800, alt: "Landing page of Crypto AML Investigator" },
  "Invoicing and billing system": { src: "/images/projects/billing.jpg", width: 1280, height: 626, alt: "Deliveries page of the billing system, with customer data blurred" },
  Indiecator: { src: "/images/projects/indiecator.jpg", width: 1280, height: 625, alt: "Home page of Indiecator" },
  "Diffed.gg": { src: "/images/projects/diffed.jpg", width: 1280, height: 800, alt: "Home page of the Diffed.gg marketplace" },
};

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="label reveal">
      <Asterisk />
      {children}
    </h2>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <h1 className="hero-title display">
            <span className="accent">{TITLE_LINES[0]}</span> <span className="indent">{TITLE_LINES[1]}</span>
          </h1>
          <p className="hero-lead">
            Hi! I&apos;m <strong>Uzair</strong>. A Full Stack AI Engineer with 4 years of experience, based in Islamabad and working US hours.
          </p>
          <div className="hero-actions">
            <TrackedLink event="cta_hire_contact" className="btn display" href={HIRE_HREF}>
              Let&apos;s talk
            </TrackedLink>
            <TrackedLink event="resume_pdf" className="btn btn-ghost display" href="/uzair-saleem-resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </TrackedLink>
          </div>
          <p className="hero-status">
            <span className="dot" aria-hidden="true" />
            Open to remote roles
          </p>
        </div>

        <div className="hero-side">
          <div className="portrait">
            <Image src="/images/uzair-portrait-blazer.jpg" alt={NAME} width={820} height={1024} priority sizes="(max-width: 820px) 330px, 330px" />
          </div>
          <dl className="stats">
            {STATS.map((s) => (
              <div className="stat" key={s.label}>
                <dt>{s.label}</dt>
                <dd className="display">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <h2 className="statement reveal">I ship AI agents, automation, SaaS products and payment systems, in teams and directly with clients.</h2>
        <p className="about-tag reveal">This is me.</p>
        <div className="about-grid reveal">
          <p className="about-hi">Hi, I&apos;m Uzair.</p>
          <div className="about-text">
            <p>I&apos;m a full stack AI engineer. I work in TypeScript, React, Next.js, Node.js, Python and PostgreSQL.</p>
            <p>
              Recent work: a B2B fuel distributor&apos;s delivery and billing system handling ~3,000 invoices a month across 100+ sites, and Indiecator, a Stripe revenue
              analytics SaaS with ~30 connected SaaS businesses.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="block" id="stack">
      <div className="wrap">
        <Label>My Stack</Label>
        <div>
          {SKILLS.map((group) => (
            <div className="stack-row reveal" key={group.label}>
              <h3 className="stack-group display">{group.label}</h3>
              <ul className="stack-items">
                {group.items.map((item) => (
                  <li key={item}>
                    <SkillIcon name={item} />
                    <span className={LOWERCASE_NAMES.has(item) ? undefined : "cap"}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="block" id="experience">
      <div className="wrap">
        <Label>My Experience</Label>
        <ol className="xp-list">
          {EXPERIENCE.map((job) => (
            <li className="reveal" key={`${job.company} ${job.dates}`}>
              <p className="xp-company">
                {job.href ? (
                  <a href={job.href} target="_blank" rel="noopener noreferrer">
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </p>
              <h3 className="xp-role display">{job.role}</h3>
              <p className="xp-meta">
                {plainDates(job.dates)} · {job.location}
              </p>
              <ul className="xp-bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{renderBold(bullet)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section className="block" id="projects">
      <div className="wrap">
        <Label>My Projects</Label>
        <ol>
          {PROJECTS.map((project, i) => {
            // "Invoicing and billing system · built at RocketDevs": title, then a note.
            const [title, note] = project.name.split(" · ");
            const shot = SHOTS[title];
            const href = project.link?.href;
            return (
              <li className="proj reveal" key={project.name}>
                <div className="proj-main">
                  <span className="proj-num display" aria-hidden="true">
                    _{String(i + 1).padStart(2, "0")}.
                  </span>
                  <div>
                    <h3 className="proj-name display">
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          {title}
                        </a>
                      ) : (
                        title
                      )}
                    </h3>
                    <p className="proj-tags">
                      {note && <span>{note}</span>}
                      {project.link && (
                        <a href={project.link.href} target="_blank" rel="noopener noreferrer">
                          {project.link.label}
                        </a>
                      )}
                    </p>
                    <ul className="proj-bullets">
                      {project.bullets.map((bullet) => (
                        <li key={bullet}>{renderBold(bullet)}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                {shot && (
                  <a className="proj-shot" href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                    <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 820px) 100vw, 380px" />
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot" id="contact">
      <div className="wrap">
        <p className="foot-ask">Have a role or a project in mind?</p>
        <TrackedLink event="contact_email" className="foot-mail display" href={LINKS.email}>
          {EMAIL}
        </TrackedLink>
        <ul className="foot-links">
          <li>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon />
              GitHub
            </a>
          </li>
          <li>
            <a href="/uzair-saleem-resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume (PDF)
            </a>
          </li>
          <li>
            <a href="/uzair-saleem-resume.docx">Resume (Word)</a>
          </li>
        </ul>
        <p className="foot-credit">© 2026 {NAME}</p>
      </div>
    </footer>
  );
}
