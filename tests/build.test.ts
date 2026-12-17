import { describe, it, expect } from 'vitest'
import { loadPage } from './helpers'

describe('build', () => {
  it('home page builds with the name as h1', () => {
    expect(loadPage('/').querySelector('h1')?.text).toContain('Curtis Warcup')
  })
})
