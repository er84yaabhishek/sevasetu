import { translations, type Locale } from '~/i18n/translations'

/**
 * Site language (English / Hindi) stored in a cookie so the choice survives
 * reloads and is also available during SSR.
 * Default is Hindi; visitors can switch to English with the navbar button.
 */
export function useLocale() {
  const cookie = useCookie<Locale>('ss-locale', {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    default: () => 'hi'
  })

  const locale = computed<Locale>({
    get: () => (cookie.value === 'hi' ? 'hi' : 'en'),
    set: (value) => {
      cookie.value = value
    }
  })

  const isHi = computed(() => locale.value === 'hi')
  const t = computed(() => translations[locale.value])

  function toggle() {
    locale.value = isHi.value ? 'en' : 'hi'
  }

  function setLocale(value: Locale) {
    locale.value = value
  }

  return { locale, isHi, t, toggle, setLocale }
}
