import { EXPERIENCE, PROJECTS, SKILLS } from "../app/resume/resume-data";
import { chatPolicy } from "../lib/ai/chatPolicy.mjs";
import { buildIndex, pagePart, searchIndex } from "../lib/ai/siteIndex.mjs";
import { SITE_PAGES } from "../lib/ai/sitePages";

const index = buildIndex(SITE_PAGES);
const top = (query: string) => searchIndex(index, query, 5);
const everything = SITE_PAGES.map((page) => page.text).join("\n");

describe("What the chat can search", () => {
  it("keeps every job with its own company, dates and bullets", () => {
    for (const job of EXPERIENCE) {
      const passage = index.passages.find((p) => p.heading === `${job.role} at ${job.company}`)!;
      expect(passage.url).toBe("/#experience");
      for (const bullet of job.bullets) expect(passage.text).toContain(bullet.replace(/\*\*/g, ""));
      for (const other of EXPERIENCE) {
        if (other.company !== job.company) expect(passage.text).not.toContain(`Company: ${other.company}`);
      }
    }
  });

  it("holds every project and every skill", () => {
    for (const project of PROJECTS) expect(everything).toContain(project.name);
    for (const group of SKILLS) for (const item of group.items) expect(everything).toContain(item);
  });

  it("finds the right section for a visitor's question", () => {
    // The billing system was built there too, so both come back.
    expect(top("What did Uzair do at RocketDevs?").map((p) => p.heading)).toContain("Full Stack Engineer at RocketDevs");
    expect(top("Hatcut video export")[0].heading).toBe("Software Engineer at Design & Desktop");
    expect(top("Bitcoin fraud GNN")[0].heading).toBe("Crypto AML Investigator");
    expect(top("contact email")[0].url).toBe("/#contact");
    expect(top("kubernetes")).toEqual([]);
  });

  it("reads each section by the path a search returns", () => {
    for (const page of SITE_PAGES) expect(pagePart(index, page.url, 0, 6000)?.text).toBeTruthy();
  });

  it("never holds the phone number, which is on the resume page only", () => {
    expect(everything).not.toMatch(/5187872|wa\.me|WhatsApp/);
    expect(JSON.stringify(chatPolicy)).not.toMatch(/5187872|wa\.me/);
  });
});
