/** Pełny PNG do nagłówka czatu i awatarów w wiadomościach (widget iframe). */
export const EVA_CHAT_ICON_PNG_SRC = '/eva-chat-icon.png?v=2'

/** Miniatura przycisku startowego na stronie sklepu. */
export const EVA_CHAT_LAUNCHER_ICON_SRC = '/eva-chat-icon-160.webp?v=2'

export const EVA_CHAT_ICON_URL_PARAM = 'iconUrl'

const DEFAULT_SITE_ORIGIN = 'https://www.evapremium.pl'

export const resolveEvaChatIconAbsoluteUrl = (siteOrigin?: string): string => {
  const base = (siteOrigin ?? process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_ORIGIN)
    .trim()
    .replace(/\/$/, '')

  return `${base}${EVA_CHAT_ICON_PNG_SRC}`
}