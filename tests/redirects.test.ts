import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { DIST, pagePath } from './helpers'

const ESSAY = '/writing/from-apple-retail-to-remote-web-development'

type Rule = { from: string; to: string; status: number }
const rules = (): Rule[] =>
  readFileSync(join(DIST, '_redirects'), 'utf8').split('\n').map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => { const [from, to, status] = l.split(/\s+/); return { from, to, status: Number(status) } })

// Cloudflare semantics: first matching rule wins; a trailing * matches any suffix.
function resolve(path: string): { to: string; status: number } | null {
  for (const r of rules()) {
    const hit = r.from.endsWith('*') ? path.startsWith(r.from.slice(0, -1)) : path === r.from || path === `${r.from}/`
    if (hit) return { to: r.to, status: r.status }
  }
  return null
}

describe('redirects', () => {
  it('sends the essay’s old URL to its new home', () =>
    expect(resolve('/blog/posts/from-apple-retail-to-remote-web-development')).toEqual({ to: ESSAY, status: 301 }))
  it('sends other old blog posts home', () => expect(resolve('/blog/algo/fizzbuzz')).toEqual({ to: '/', status: 301 }))
  it('sends /projects to the work section', () => expect(resolve('/projects')).toEqual({ to: '/#work', status: 301 }))
  it('sends the old résumé PDF to the résumé page', () =>
    expect(resolve('/static/Curtis_Warcup_Resume.pdf')).toEqual({ to: '/resume', status: 301 }))
  it.each(['/', '/resume', '/work/glasses-cms', ESSAY])('leaves %s alone', (p) => expect(resolve(p)).toBeNull())
  it('builds the essay page', () => expect(existsSync(pagePath(ESSAY))).toBe(true))
  it('builds a 404 page', () => expect(existsSync(join(DIST, '404.html'))).toBe(true))
})
