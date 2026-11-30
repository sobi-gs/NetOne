import { describe, expect, it } from 'vitest'
import { normalizePhone, validateContact } from '../app/utils/validateContact'

const valid = {
  name: 'سارا',
  phone: '09121234567',
  business: 'فروشگاه نمونه',
  topic: 'website',
  message: 'یک سایت برای معرفی مغازه می‌خواهیم.',
}

describe('validateContact', () => {
  it('accepts a complete form', () => {
    expect(validateContact(valid)).toEqual({})
  })

  it('requires every field', () => {
    expect(validateContact({
      name: ' ',
      phone: '',
      business: '',
      topic: '',
      message: ' ',
    })).toEqual({
      name: 'required',
      phone: 'required',
      business: 'required',
      topic: 'required',
      message: 'required',
    })
  })

  it('rejects a short message and a bad phone', () => {
    expect(validateContact({ ...valid, phone: '123', message: 'کوتاه' }).phone).toBe('phoneInvalid')
    expect(validateContact({ ...valid, message: 'کوتاه' }).message).toBe('messageShort')
  })

  it('accepts Persian digits and a +98 prefix', () => {
    expect(normalizePhone('۰۹۱۲۱۲۳۴۵۶۷')).toBe('09121234567')
    expect(normalizePhone('+98 912 123 4567')).toBe('09121234567')
    expect(validateContact({ ...valid, phone: '۰۹۱۲۱۲۳۴۵۶۷' })).toEqual({})
  })
})
