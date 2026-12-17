import { describe, it, expect } from 'vitest'
import { shortcutFor, SHORTCUTS } from '../src/scripts/shortcuts'

const body = { tagName: 'BODY', isContentEditable: false }
const key = (k: string, mods: Partial<Record<'metaKey' | 'ctrlKey' | 'altKey' | 'shiftKey', boolean>> = {}) => ({
  key: k, metaKey: false, ctrlKey: false, altKey: false, shiftKey: false, ...mods,
})

describe('shortcutFor', () => {
  it('maps r to the résumé', () => expect(shortcutFor(key('r'), body)).toBe('/resume'))
  it('maps every shortcut key', () => {
    for (const [k, href] of Object.entries(SHORTCUTS)) expect(shortcutFor(key(k), body)).toBe(href)
  })
  it('accepts uppercase from caps lock', () => expect(shortcutFor(key('R'), body)).toBe('/resume'))
  it.each(['metaKey', 'ctrlKey', 'altKey', 'shiftKey'] as const)('ignores %s combos', (m) => {
    expect(shortcutFor(key('r', { [m]: true }), body)).toBeNull()
  })
  it.each(['INPUT', 'TEXTAREA', 'SELECT'])('ignores typing in %s', (tagName) => {
    expect(shortcutFor(key('r'), { tagName, isContentEditable: false })).toBeNull()
  })
  it('ignores contenteditable', () => {
    expect(shortcutFor(key('r'), { tagName: 'DIV', isContentEditable: true })).toBeNull()
  })
  it('ignores unknown keys', () => expect(shortcutFor(key('x'), body)).toBeNull())
})
