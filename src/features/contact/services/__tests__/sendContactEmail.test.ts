import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { ContactFormInput } from '../../model/contactFormSchema'
import type { ContactMailConfig } from '../../config/contactMailEnv'
import { buildContactMailContent, sendContactEmail } from '../sendContactEmail'

const baseInput: ContactFormInput = {
  firstName: 'Anna',
  email: 'anna@example.com',
  subject: 'Zapytanie',
  message: 'Proszę o informację o dopasowaniu do Audi A4.',
}

const baseConfig: ContactMailConfig = {
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  user: 'evapremium.kontakt@gmail.com',
  pass: 'app-password-here',
  to: 'evapremium.kontakt@gmail.com',
}

const sendMailMock = vi.fn().mockResolvedValue({ messageId: 'test-id' })

vi.mock('nodemailer', () => ({
  default: {
    createTransport: vi.fn(() => ({
      sendMail: sendMailMock,
    })),
  },
}))

describe('buildContactMailContent', () => {
  it('escapes html in user fields', () => {
    const { html, text } = buildContactMailContent({
      ...baseInput,
      firstName: '<script>',
      message: 'Hej & cześć',
    })

    expect(html).not.toContain('<script>')
    expect(html).toContain('&lt;script&gt;')
    expect(html).toContain('Hej &amp; cześć')
    expect(text).toContain('Hej & cześć')
  })
})

describe('sendContactEmail', () => {
  beforeEach(() => {
    sendMailMock.mockClear()
  })

  it('sends mail to configured inbox with reply-to set to visitor', async () => {
    await sendContactEmail(baseInput, baseConfig)

    expect(sendMailMock).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'evapremium.kontakt@gmail.com',
        replyTo: 'anna@example.com',
        subject: expect.stringContaining('Zapytanie'),
      }),
    )
  })
})