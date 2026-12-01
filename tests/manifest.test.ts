import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('web app manifest', () => {
  const manifest = JSON.parse(readFileSync(new URL('../public/manifest.webmanifest', import.meta.url), 'utf8'))

  it('is installable as a standalone app', () => {
    expect(manifest.name).toBe('Net One')
    expect(manifest.display).toBe('standalone')
    expect(manifest.start_url).toBe('/')
    expect(manifest.icons.map((icon: { sizes: string }) => icon.sizes)).toEqual(
      expect.arrayContaining(['192x192', '512x512']),
    )
  })
})
