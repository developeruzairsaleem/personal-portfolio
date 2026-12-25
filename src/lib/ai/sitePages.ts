// What the chat can search: the home page's sections, written from the same data the page renders.
// Built from the data and not by crawling the page, because the page shows each company above its job title,
// and a crawler that cuts at headings files the company under the job before it.
// Only what the home page shows goes in here. The resume page's phone number stays out.

import { EXPERIENCE, HEADLINE, NAME, PROJECTS, SKILLS, SUMMARY } from "@/app/resume/resume-data";
import { EMAIL, LINKS } from "@/app/site-chrome";

const plain = (text: string) => text.replace(/\*\*/g, "").replace(/\s*–\s*/g, " to ");
const list = (items: string[]) => items.map((item) => `- ${plain(item)}`).join("\n");

export const SITE_PAGES = [
  {
    url: "/#about",
    title: `About ${NAME}`,
    text: `${NAME} is a ${HEADLINE}, based in Islamabad and working US hours. Open to remote roles.\n\n${SUMMARY}`,
  },
  {
    url: "/#experience",
    title: "Work experience",
    text: EXPERIENCE.map(
      (job) =>
        `## ${job.role} at ${job.company}\n\nCompany: ${job.company}. Role: ${job.role}. Dates: ${plain(job.dates)}. Location: ${job.location}.\n${list(job.bullets)}`,
    ).join("\n\n"),
  },
  {
    url: "/#projects",
    title: "Projects",
    text: PROJECTS.map(
      (project) =>
        `## ${project.name}\n\nProject: ${project.name}.${project.link ? ` Link: ${project.link.href}` : ""}\n${list(project.bullets)}`,
    ).join("\n\n"),
  },
  {
    url: "/#stack",
    title: "Skills and stack",
    text: SKILLS.map((group) => `## ${group.label} skills\n\n${group.items.join(", ")}`).join("\n\n"),
  },
  {
    url: "/#contact",
    title: `Contact ${NAME}`,
    text: `Email: ${EMAIL}\nLinkedIn: ${LINKS.linkedin}\nGitHub: ${LINKS.github}\nResume (PDF): https://uzairsaleem.dev/uzair-saleem-resume.pdf\nTo hire or interview ${NAME}, write to ${EMAIL}.`,
  },
];
