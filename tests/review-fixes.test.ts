import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { DIST } from './helpers'

const ROOT = join(import.meta.dirname, '..')
const read = (p: string) => readFileSync(join(ROOT, p), 'utf8')
const walk = (d: string): string[] => readdirSync(d).flatMap((n) => statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)])

function contrast(a: string, b: string) {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

describe('review fixes', () => {
  it('ships no leftover blog feeds or old sitemap', () => {
    const xml = walk(join(ROOT, 'public')).filter((f) => f.endsWith('.xml'))
    expect(xml).toEqual([])
    expect(existsSync(join(DIST, 'feed.xml'))).toBe(false)
  })

  it('redirects the old feed and both forms of the essay URL', () => {
    const r = read('public/_redirects')
    expect(r).toMatch(/^\/feed\.xml\s+\/\s+301$/m)
    expect(r).toMatch(/^\/blog\/posts\/from-apple-retail-to-remote-web-development\/\s+\/writing\//m)
  })

  it('lists every exact redirect before the first wildcard', () => {
    const lines = read('public/_redirects').split('\n').filter((l) => l.trim() && !l.startsWith('#'))
    const firstStar = lines.findIndex((l) => l.split(/\s+/)[0].includes('*'))
    expect(lines.slice(firstStar).every((l) => l.split(/\s+/)[0].includes('*'))).toBe(true)
  })

  it('does not claim the GlassesCMS migration or same-week minutes as done', () => {
    const copy = ['src/content/work/glasses-cms.md', 'src/content/work/strata-council-toolkit.md', 'src/pages/resume.astro', 'src/components/ClientWork.astro'].map(read).join('\n')
    for (const claim of ['without losing a record', 'full history intact', 'migrated 630K', 'same week as the meeting']) {
      expect(copy).not.toContain(claim)
    }
  })

  it('print styles force readable muted text on white paper', () => {
    const css = read('src/styles/print.css')
    expect(css.slice(css.indexOf('@media print'))).toMatch(/--ink-soft:\s*#[0-9a-f]{3,6}/i)
  })

  it('current-page keycap legend meets 4.5:1 in dark mode', () => {
    const dark = read('src/styles/tokens.css').split('prefers-color-scheme: dark')[1]
    const mod = dark.match(/--mod:\s*(#[0-9a-f]{6})/i)![1]
    expect(contrast(mod, '#f4f5f7')).toBeGreaterThanOrEqual(4.5)
  })
})
