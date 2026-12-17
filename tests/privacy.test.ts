import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const ROOT = join(import.meta.dirname, '..')
const TERMS_FILE = join(ROOT, 'private', 'banned-terms.txt')
const TEXT = new Set(['.astro', '.ts', '.md', '.mdx', '.html', '.css', '.svg', '.json', '.txt', '.xml', '.js', ''])

function walk(dir: string): string[] {
  if (!existsSync(dir)) return []
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    return statSync(p).isDirectory() ? walk(p) : TEXT.has(extname(p)) ? [p] : []
  })
}

describe('privacy guard', () => {
  it('no banned term appears in src, public or dist', () => {
    if (!existsSync(TERMS_FILE)) throw new Error('private/banned-terms.txt missing')
    const terms = readFileSync(TERMS_FILE, 'utf8')
      .split('\n').map((t) => t.trim().toLowerCase()).filter((t) => t && !t.startsWith('#'))
    expect(terms.length).toBeGreaterThan(0)
    const hits: string[] = []
    for (const file of ['src', 'public', 'dist'].flatMap((d) => walk(join(ROOT, d)))) {
      const body = readFileSync(file, 'utf8').toLowerCase()
      for (const t of terms) if (body.includes(t)) hits.push(`${file.replace(ROOT, '')}: "${t}"`)
    }
    expect(hits).toEqual([])
  })
})
