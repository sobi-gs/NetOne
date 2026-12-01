import { canStore, isImmutableAsset } from '../public/sw-policy.js'
import { describe, expect, it } from 'vitest'

describe('service worker cache policy', () => {
  it('keeps hashed build files and icons in the durable cache', () => {
    expect(isImmutableAsset('/_nuxt/entry.abc123.js')).toBe(true)
    expect(isImmutableAsset('/icon-512.png')).toBe(true)
    expect(isImmutableAsset('/favicon.svg')).toBe(true)
  })

  it('loads pages from the network so the language cookie stays current', () => {
    expect(isImmutableAsset('/')).toBe(false)
    expect(isImmutableAsset('/services')).toBe(false)
    expect(isImmutableAsset('/services/_payload.json')).toBe(false)
  })

  it('stores only successful same-origin responses', () => {
    expect(canStore({ ok: true, type: 'basic', redirected: false })).toBe(true)
    expect(canStore({ ok: false, type: 'basic', redirected: false })).toBe(false)
    expect(canStore({ ok: true, type: 'basic', redirected: true })).toBe(false)
    expect(canStore({ ok: true, type: 'opaqueredirect', redirected: false })).toBe(false)
  })
})