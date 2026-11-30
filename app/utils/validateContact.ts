export const contactTopics = ['website', 'app', 'setup', 'online'] as const

export type ContactTopic = (typeof contactTopics)[number]

export type ContactInput = {
  name: string
  phone: string
  business: string
  topic: string
  message: string
}

export type ContactErrorCode =
  | 'required'
  | 'nameShort'
  | 'nameLong'
  | 'phoneInvalid'
  | 'businessShort'
  | 'businessLong'
  | 'topicInvalid'
  | 'messageShort'
  | 'messageLong'

const nameLimit = 80
const businessLimit = 80
const messageLimit = 800

function toAsciiDigits(value: string) {
  const persian = '۰۱۲۳۴۵۶۷۸۹'
  const arabic = '٠١٢٣٤٥٦٧٨٩'
  return value.replace(/[0-9۰-۹٠-٩]/g, (digit) => {
    const persianIndex = persian.indexOf(digit)
    if (persianIndex >= 0) return String(persianIndex)
    const arabicIndex = arabic.indexOf(digit)
    if (arabicIndex >= 0) return String(arabicIndex)
    return digit
  })
}

export function normalizePhone(raw: string) {
  let value = toAsciiDigits(raw).replace(/[\s().-]/g, '')
  if (value.startsWith('+98')) value = `0${value.slice(3)}`
  else if (value.startsWith('0098')) value = `0${value.slice(4)}`
  else if (value.startsWith('98') && value.length === 12) value = `0${value.slice(2)}`
  else if (/^9\d{9}$/.test(value)) value = `0${value}`
  return /^09\d{9}$/.test(value) ? value : ''
}

function characterLength(value: string) {
  return [...value].length
}

export function validateContact(input: ContactInput) {
  const errors: Partial<Record<keyof ContactInput, ContactErrorCode>> = {}
  const name = input.name.trim()
  const business = input.business.trim()
  const message = input.message.trim()
  const topic = input.topic.trim()

  if (!name) errors.name = 'required'
  else if (characterLength(name) < 2 || !/\p{L}/u.test(name)) errors.name = 'nameShort'
  else if (characterLength(name) > nameLimit) errors.name = 'nameLong'

  if (!input.phone.trim()) errors.phone = 'required'
  else if (!normalizePhone(input.phone)) errors.phone = 'phoneInvalid'

  if (!business) errors.business = 'required'
  else if (characterLength(business) < 2 || !/\p{L}/u.test(business)) errors.business = 'businessShort'
  else if (characterLength(business) > businessLimit) errors.business = 'businessLong'

  if (!topic) errors.topic = 'required'
  else if (!contactTopics.includes(topic as ContactTopic)) errors.topic = 'topicInvalid'

  if (!message) errors.message = 'required'
  else if (characterLength(message) < 10) errors.message = 'messageShort'
  else if (characterLength(message) > messageLimit) errors.message = 'messageLong'

  return errors
}
