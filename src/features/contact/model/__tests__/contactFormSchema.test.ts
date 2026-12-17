import { describe, it, expect } from 'vitest'
import { contactFormSchema } from '../contactFormSchema'

describe('contactFormSchema', () => {
  it('accepts valid payload', () => {
    const result = contactFormSchema.safeParse({
      firstName: 'Jan',
      email: 'jan@example.com',
      subject: 'Pytanie o dywaniki',
      message: 'Dzień dobry, chciałbym zapytać o dopasowanie.',
    })

    expect(result.success).toBe(true)
  })

  it('rejects invalid email', () => {
    const result = contactFormSchema.safeParse({
      firstName: 'Jan',
      email: 'not-an-email',
      subject: 'Temat',
      message: 'Treść wiadomości.',
    })

    expect(result.success).toBe(false)
  })

  it('rejects too short message', () => {
    const result = contactFormSchema.safeParse({
      firstName: 'Jan',
      email: 'jan@example.com',
      subject: 'Temat',
      message: 'Krótko',
    })

    expect(result.success).toBe(false)
  })
})