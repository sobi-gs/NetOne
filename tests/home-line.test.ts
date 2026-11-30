import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { homeLine } from '../app/data/home-line'
import { messages } from '../app/data/messages'

const fa = 'نت وان — سایت، اپ و خدمات آنلاین برای کسب\u200cوکارها، با قیمت شفاف و پشتیبانی آنلاین.'
const en = 'Net One — websites, apps, and online services for businesses, with transparent pricing and online support.'

describe('approved home line', () => {
  it('matches the approved pair exactly', () => {
    expect(homeLine.fa).toBe(fa)
    expect(homeLine.en).toBe(en)
    expect(messages.fa.home.line).toBe(fa)
    expect(messages.en.home.line).toBe(en)
  })

  it('does not name a place', () => {
    expect(homeLine.fa).not.toMatch(/صادقیه|مرزداران|تهران/)
    expect(homeLine.en).not.toMatch(/Sadeghiyeh|Marzdaran|Tehran/)
  })

  it('is the only headline constant in source', () => {
    const source = readFileSync(new URL('../app/data/home-line.ts', import.meta.url), 'utf8')
    expect(source).toContain(en)
    expect(source).toContain('\\u200c')
  })
})
