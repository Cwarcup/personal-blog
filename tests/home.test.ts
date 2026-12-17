import { describe, it, expect } from 'vitest'
import { execSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { parse } from 'node-html-parser'
import { readFileSync } from 'node:fs'
import { loadPage } from './helpers'

const ORDER = ['home-budget', 'strata-council-toolkit', 'glasses-cms', 'whatsapp-mcp']

describe('home page', () => {
  const home = () => loadPage('/')

  it('lists the four case studies in order', () => {
    const hrefs = home().querySelectorAll('#work a[href^="/work/"]').map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual(ORDER.map((s) => `/work/${s}`))
  })

  it('shows the open-to-roles status', () => {
    expect(home().querySelector('[data-status]')?.text.trim()).toBe('Open to remote roles across North America.')
  })

  it('contact has email, GitHub and LinkedIn', () => {
    const hrefs = home().querySelectorAll('#contact a').map((a) => a.getAttribute('href'))
    expect(hrefs).toContain('mailto:curtis.gwarcup@gmail.com')
    expect(hrefs).toContain('https://github.com/Cwarcup')
    expect(hrefs).toContain('https://www.linkedin.com/in/curtiswarcup/')
  })

  it('links both client sites', () => {
    const hrefs = home().querySelectorAll('#clients a').map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual(expect.arrayContaining(['https://straightflush.ca', 'https://rankinspence.ca']))
  })

  it('renders no status element when the status is switched off', () => {
    const out = mkdtempSync(join(tmpdir(), 'cw-status-'))
    execSync(`npx astro build --outDir ${out}`, { env: { ...process.env, STATUS_ENABLED: 'false' }, stdio: 'ignore' })
    const page = parse(readFileSync(join(out, 'index.html'), 'utf8'))
    expect(page.querySelector('[data-status]')).toBeNull()
    expect(page.querySelector('.led')).toBeNull()
  }, 60_000)
})
