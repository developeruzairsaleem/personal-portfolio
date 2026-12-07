import '@testing-library/jest-dom'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import Home from '../app/page'
import Resume from '../app/resume/Resume'
import { TITLE_LINES, plainDates } from '../components/site/sections'
import { STATS } from '../components/site/stats'
import { EXPERIENCE, HEADLINE, NAME, PROJECTS, SKILLS } from '../app/resume/resume-data'

jest.mock('@vercel/analytics', () => ({ track: jest.fn() }))

const toText = (markup: string) =>
  markup
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')

const html = renderToStaticMarkup(<Home />)
const text = toText(html)
// Case studies are off the site for now; their text is kept and must stay clean.
const workSource = readFileSync(join(__dirname, '../content/work-data.ts'), 'utf8')

// A bullet's **bold** part renders as <strong>, which toText turns into spaces
// around it. Compare without the space that lands before punctuation.
const squash = (s: string) => s.replace(/\s+([.,)])/g, '$1').replace(/\(\s+/g, '(')
const plain = (bullet: string) => squash(bullet.replace(/\*\*/g, ''))
const body = squash(text)

// Wording the fact sheet rules out. Matched as plain substrings, any case, so
// "console" or "standalone" would trip it too. That is on purpose.
const BANNED = ['sole', 'alone', 'final-year', 'Sat-Raj', 'freelance', 'Paddle', 'led a team']

describe('Home page', () => {
  it('has a single h1, and it reads the agreed title', () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(TITLE_LINES.join(' ')).toBe(HEADLINE)
    expect(HEADLINE).toBe('Full Stack AI Engineer')
    expect(toText(html.match(/<h1[\s\S]*?<\/h1>/)![0]).trim()).toBe('Full Stack AI Engineer')
    expect(text).toContain(NAME)
  })

  it('opens with the short introduction, the photo and one figure about him', () => {
    expect(text).toContain("Hi! I'm Uzair . A Full Stack AI Engineer with 4 years of experience, based in Islamabad and working US hours.")
    expect(text).toContain('Open to remote roles')
    expect(html).toMatch(/<img[^>]*alt="Uzair Saleem"/)
    // Beside the photo: years of experience only. Numbers that belong to one
    // project stay in the Experience and Projects sections.
    expect(STATS).toEqual([{ value: '4', label: 'Years of Experience' }])
    const figures = html.match(/<dl class="stats">[\s\S]*?<\/dl>/)![0]
    expect(toText(figures).trim()).toBe('Years of Experience 4')
    expect(text).not.toContain('Invoices Handled a Month')
    expect(text).not.toContain('SaaS Businesses Connected')
  })

  it('names recent work in the About paragraph without project numbers', () => {
    const about = toText(html.match(/<section class="about"[\s\S]*?<\/section>/)![0])
    expect(about).toContain("Recent work: a B2B fuel distributor's delivery and billing system, and Indiecator, a Stripe revenue analytics SaaS.")
    // No counts here ("~3,000", "100+", "~30"): they stay with the entries below.
    expect(about).not.toMatch(/~\s?\d|\d\+|\d,\d{3}/)
    expect(about).not.toContain('invoices a month')
    expect(about).not.toContain('connected SaaS businesses')
  })

  it('has the two hero buttons', () => {
    expect(html).toMatch(/<a[^>]*href="mailto:uzair@uzairsaleem\.dev\?[^"]*"[^>]*>Let&#x27;s talk<\/a>/)
    expect(html).toMatch(/<a[^>]*href="\/uzair-saleem-resume\.pdf"[^>]*>Resume<\/a>/)
  })

  it('has a switch between dark and light mode', () => {
    expect(html).toMatch(/<button[^>]*aria-label="Switch between dark and light mode"/)
  })

  it('renders the sections in order: about, stack, experience, projects, contact', () => {
    const at = ['id="top"', 'id="about"', 'id="stack"', 'id="experience"', 'id="projects"', 'id="contact"'].map((id) => html.indexOf(id))
    expect(at.every((i) => i > -1)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
  })

  it('shows every experience entry from resume-data.ts with all of its bullets', () => {
    expect(EXPERIENCE).toHaveLength(4)
    for (const job of EXPERIENCE) {
      expect(text).toContain(job.company)
      expect(text).toContain(job.role)
      expect(text).toContain(job.location)
      expect(text).toContain(plainDates(job.dates))
      for (const bullet of job.bullets) expect(body).toContain(plain(bullet))
    }
    expect(text).toContain('Sep 2025 to Present')
    expect(text).toContain('Feb 2025 to Aug 2025')
    expect(text).toContain('Mar 2023 to Jan 2025')
    expect(text).toContain('Jan 2023 to Feb 2023')
  })

  it('shows every project from resume-data.ts with its link, its bullets and a screenshot', () => {
    expect(PROJECTS).toHaveLength(4)
    for (const project of PROJECTS) {
      const [title, note] = project.name.split(' · ')
      expect(text).toContain(title)
      if (note) expect(text).toContain(note)
      expect(project.link).toBeTruthy()
      expect(html).toContain(`href="${project.link!.href}"`)
      expect(text).toContain(project.link!.label)
      for (const bullet of project.bullets) expect(body).toContain(plain(bullet))
    }
    expect(html.match(/class="proj-shot"/g)).toHaveLength(4)
  })

  it('lists every skill group and skill from resume-data.ts', () => {
    for (const g of SKILLS) {
      expect(text).toContain(g.label)
      for (const item of g.items) expect(text).toContain(item)
    }
  })

  it('links email, LinkedIn, GitHub and the resume in all three forms', () => {
    expect(html).toContain('mailto:uzair@uzairsaleem.dev')
    expect(html).toContain('https://www.linkedin.com/in/uzair-saleem-5a399825a/')
    expect(html).toContain('https://github.com/developeruzairsaleem')
    expect(html).toContain('href="/resume"')
    expect(html).toContain('href="/uzair-saleem-resume.pdf"')
    expect(html).toContain('href="/uzair-saleem-resume.docx"')
  })

  it('has no case studies and no blog for now', () => {
    expect(html).not.toContain('href="/work')
    expect(html).not.toContain('href="/blog')
    expect(text.toLowerCase()).not.toContain('case study')
    expect(text.toLowerCase()).not.toContain('case studies')
  })

  it('names the client only through the project link', () => {
    expect(html).toContain('href="https://satraj.inc"')
    expect(text).not.toContain('Sat-Raj')
  })

  it('never uses em or en dashes in visible copy', () => {
    expect(text).not.toContain('—')
    expect(text).not.toContain('–')
  })
})

describe('Wording rules', () => {
  it.each(BANNED)('"%s" appears nowhere on the home page or in the kept case-study text', (phrase) => {
    const needle = phrase.toLowerCase()
    expect(html.toLowerCase()).not.toContain(needle)
    expect(workSource.toLowerCase()).not.toContain(needle)
  })

  it.each(['solo', 'single-handedly', 'university', 'student', 'team of three', 'spearheaded', 'leveraged', 'passionate', 'robust', 'seamless', 'cutting-edge'])(
    '"%s" appears nowhere on the home page or in the kept case-study text',
    (phrase) => {
      expect(html.toLowerCase()).not.toContain(phrase)
      expect(workSource.toLowerCase()).not.toContain(phrase)
    },
  )

  it('never calls the current role contract work', () => {
    expect(text.toLowerCase()).not.toContain('contract')
  })

  it('keeps out what the record contradicts', () => {
    for (const claim of ['QuickBooks Online', '.NET', 'C#', 'mentored', 'Senior', '90 seconds']) {
      expect(workSource).not.toContain(claim)
      expect(text).not.toContain(claim)
    }
  })

  it('has no em or en dashes in the kept case-study text', () => {
    expect(workSource).not.toContain('—')
    expect(workSource).not.toContain('–')
  })
})

describe('Public folder', () => {
  // Everything in public/ is served to anyone who has the address. Old
  // pictures, videos and PDFs stay out: each file has to be used by the site
  // or by the resume scripts.
  const root = join(__dirname, '../..')
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      if (entry.isDirectory()) return walk(join(dir, entry.name))
      return entry.name === '.DS_Store' ? [] : [join(dir, entry.name)]
    })
  const source = [...walk(join(root, 'src')), ...walk(join(root, 'scripts'))]
    .filter((file) => /\.(tsx?|mts|mjs|css)$/.test(file) && !file.includes('__tests__'))
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n')

  it('holds only files the site uses', () => {
    const publicDir = join(root, 'public')
    const served = walk(publicDir).map((file) => file.slice(publicDir.length))
    expect(served).toContain('/uzair-saleem-resume.pdf')
    expect(served.filter((path) => !source.includes(path))).toEqual([])
  })
})

describe('Resume document', () => {
  const resume = renderToStaticMarkup(<Resume />)

  it('renders the name, the title and every experience date', () => {
    expect(resume).toContain(NAME)
    expect(resume).toContain('Full Stack AI Engineer')
    for (const job of EXPERIENCE) expect(resume).toContain(job.dates)
  })
})
