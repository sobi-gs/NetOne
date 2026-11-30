import { messages } from '~/data/messages'
import { isLocale, type Locale } from '~/data/locale'

/**
 * Language for the whole interface.
 * The cookie stores only fa or en. It is not a place for secrets.
 */
export function useLocale() {
  const stored = useCookie<string>('net-one-locale', {
    default: () => 'fa',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 180,
  })

  const locale = computed<Locale>({
    get() {
      return isLocale(stored.value) ? stored.value : 'fa'
    },
    set(next) {
      stored.value = next
    },
  })

  const copy = computed(() => messages[locale.value])
  const dir = computed(() => (locale.value === 'fa' ? 'rtl' : 'ltr'))
  const lang = computed(() => locale.value)

  function setLocale(next: Locale) {
    locale.value = next
  }

  return { locale, copy, dir, lang, setLocale }
}
