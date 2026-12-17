import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'

const sendContactEmailMock = vi.fn()
const getContactMailConfigMock = vi.fn()

vi.mock('@/features/contact/services/sendContactEmail', () => ({
  sendContactEmail: (...args: unknown[]) => sendContactEmailMock(...args),
}))

vi.mock('@/features/contact/config/contactMailEnv', () => ({
  getContactMailConfig: () => getContactMailConfigMock(),
}))

import { POST } from '../route'

describe('POST /api/contact', () => {
  beforeEach(() => {
    sendContactEmailMock.mockReset()
    getContactMailConfigMock.mockReset()
    getContactMailConfigMock.mockReturnValue({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      user: 'evapremium.kontakt@gmail.com',
      pass: 'secret',
      to: 'evapremium.kontakt@gmail.com',
    })
  })

  it('returns 400 for invalid body', async () => {
    const request = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({ email: 'bad' }),
    })

    const response = await POST(request)
    expect(response.status).toBe(400)
    expect(sendContactEmailMock).not.toHaveBeenCalled()
  })

  it('returns 503 when smtp is not configured', async () => {
    getContactMailConfigMock.mockReturnValue(null)

    const request = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'Jan',
        email: 'jan@example.com',
        subject: 'Pytanie',
        message: 'Długa treść wiadomości testowej.',
      }),
    })

    const response = await POST(request)
    expect(response.status).toBe(503)
  })

  it('sends email for valid payload', async () => {
    const request = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'Jan',
        email: 'jan@example.com',
        subject: 'Pytanie',
        message: 'Długa treść wiadomości testowej.',
      }),
    })

    const response = await POST(request)
    const json = await response.json()

    expect(response.status).toBe(200)
    expect(json.success).toBe(true)
    expect(sendContactEmailMock).toHaveBeenCalledOnce()
  })
})