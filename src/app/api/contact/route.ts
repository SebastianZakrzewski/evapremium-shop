import { NextRequest, NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { getContactMailConfig } from '@/features/contact/config/contactMailEnv'
import { contactFormSchema } from '@/features/contact/model/contactFormSchema'
import { sendContactEmail } from '@/features/contact/services/sendContactEmail'

export const maxDuration = 30

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const input = contactFormSchema.parse(body)

    const mailConfig = getContactMailConfig()
    if (!mailConfig) {
      console.error('[Contact] SMTP is not configured (SMTP_USER, SMTP_PASS)')
      return NextResponse.json(
        {
          success: false,
          error:
            'Wysyłka wiadomości jest tymczasowo niedostępna. Spróbuj później lub napisz bezpośrednio na e-mail.',
        },
        { status: 503 },
      )
    }

    await sendContactEmail(input, mailConfig)

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Sprawdź poprawność pól formularza.',
          details: error.flatten().fieldErrors,
        },
        { status: 400 },
      )
    }

    console.error('[Contact] Failed to send message:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę.',
      },
      { status: 500 },
    )
  }
}