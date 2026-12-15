import { describe, expect, it } from 'vitest'

import {
  EVA_CHAT_ICON_URL_PARAM,
  resolveEvaChatIconAbsoluteUrl,
} from '../evaChatIcon'

describe('evaChatIcon', () => {
  it('builds absolute png url from shop origin', () => {
    expect(resolveEvaChatIconAbsoluteUrl('http://127.0.0.1:3010')).toBe(
      'http://127.0.0.1:3010/eva-chat-icon.png?v=2',
    )
  })

  it('exports iconUrl param name for widget iframe', () => {
    expect(EVA_CHAT_ICON_URL_PARAM).toBe('iconUrl')
  })
})