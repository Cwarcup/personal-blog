import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadPage } from './helpers'

describe('résumé', () => {
  it('has experience, projects, skills and education sections', () => {
    const page = loadPage('/resume')
    for (const id of ['experience', 'projects', 'skills', 'education']) expect(page.querySelector(`#${id}`)).not.toBeNull()
  })
  it('lists the four Claude projects', () => {
    const text = loadPage('/resume').querySelector('#projects')!.text
    for (const t of ['Home Budget', 'Strata council toolkit', 'GlassesCMS', 'WhatsApp MCP']) expect(text).toContain(t)
  })
  it('print styles hide nav, footer and the shortcut hint', () => {
    const css = readFileSync(join(import.meta.dirname, '..', 'src/styles/print.css'), 'utf8')
    const print = css.slice(css.indexOf('@media print'))
    for (const sel of ['nav', 'footer', '[data-shortcut-hint]']) expect(print).toContain(sel)
    expect(print).toMatch(/display:\s*none/)
  })
})
