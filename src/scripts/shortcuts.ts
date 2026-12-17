export const SHORTCUTS: Record<string, string> = {
  h: '/',
  w: '/#work',
  r: '/resume',
  c: '/#contact',
}

type KeyLike = Pick<KeyboardEvent, 'key' | 'metaKey' | 'ctrlKey' | 'altKey' | 'shiftKey'>
type TargetLike = { tagName: string; isContentEditable: boolean }

const TYPING = new Set(['INPUT', 'TEXTAREA', 'SELECT'])

export function shortcutFor(e: KeyLike, target: TargetLike): string | null {
  if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return null
  if (TYPING.has(target.tagName) || target.isContentEditable) return null
  return SHORTCUTS[e.key.toLowerCase()] ?? null
}
