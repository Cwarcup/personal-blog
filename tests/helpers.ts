import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { parse, type HTMLElement } from 'node-html-parser'

export const DIST = join(import.meta.dirname, '..', 'dist')

export function pagePath(path: string): string {
  const clean = path.replace(/^\/|\/$/g, '')
  return clean ? join(DIST, clean, 'index.html') : join(DIST, 'index.html')
}

export function loadPage(path: string): HTMLElement {
  const file = pagePath(path)
  if (!existsSync(file)) throw new Error(`No built page at ${file}`)
  return parse(readFileSync(file, 'utf8'))
}
