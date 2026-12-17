import { describe, it, expect } from 'vitest'
import { loadPage } from './helpers'

describe('build', () => {
  it('home page builds with the name as h1', () => {
    expect(loadPage('/').querySelector('h1')?.text).toContain('Curtis Warcup')
  })
})

describe('keycap nav', () => {
  it('every nav keycap is a real link with an href', () => {
    const items = loadPage('/').querySelectorAll('nav[aria-label="Main"] a')
    expect(items.length).toBe(4)
    for (const a of items) expect(a.getAttribute('href')).toMatch(/^\//)
  })
  it('marks the current page', () => {
    expect(loadPage('/').querySelector('nav[aria-label="Main"] a[aria-current="page"]')?.getAttribute('href')).toBe('/')
  })
})
