import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { loadPage, DIST } from './helpers'

const SLUGS = ['home-budget', 'strata-council-toolkit', 'glasses-cms', 'whatsapp-mcp']
const front = (slug: string) => readFileSync(join(import.meta.dirname, '..', 'src/content/work', `${slug}.md`), 'utf8')

describe('case study pages', () => {
  it.each(SLUGS)('%s has a titled h1 and a figure with alt text that exists', (slug) => {
    const page = loadPage(`/work/${slug}`)
    const title = front(slug).match(/^title: (.+)$/m)![1]
    expect(page.querySelector('h1')?.text.trim()).toBe(title)
    const img = page.querySelector('main img')
    expect(img?.getAttribute('alt')?.length).toBeGreaterThan(10)
    expect(existsSync(join(DIST, img!.getAttribute('src')!))).toBe(true)
  })
  it.each(['glasses-cms', 'strata-council-toolkit'])('%s uses a diagram, not a screenshot', (slug) => {
    expect(front(slug)).toMatch(/kind: diagram/)
  })
  it('only the WhatsApp fork may link to source', () => {
    for (const s of SLUGS.filter((s) => s !== 'whatsapp-mcp')) expect(front(s)).not.toMatch(/sourceUrl:/)
  })
  it('case study pages link back to the work list', () => {
    expect(loadPage('/work/glasses-cms').querySelector('main a[href="/#work"]')).not.toBeNull()
  })
})
