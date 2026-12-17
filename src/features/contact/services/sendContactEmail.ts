import 'server-only'
import nodemailer from 'nodemailer'
import type { ContactMailConfig } from '../config/contactMailEnv'
import type { ContactFormInput } from '../model/contactFormSchema'

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export const buildContactMailContent = (input: ContactFormInput) => {
  const safeFirstName = escapeHtml(input.firstName)
  const safeEmail = escapeHtml(input.email)
  const safeSubject = escapeHtml(input.subject)
  const safeMessage = escapeHtml(input.message).replace(/\n/g, '<br />')

  const html = `
    <h2>Nowa wiadomość z formularza kontaktowego</h2>
    <p><strong>Imię:</strong> ${safeFirstName}</p>
    <p><strong>E-mail:</strong> ${safeEmail}</p>
    <p><strong>Temat:</strong> ${safeSubject}</p>
    <p><strong>Wiadomość:</strong></p>
    <p>${safeMessage}</p>
  `.trim()

  const text = [
    'Nowa wiadomość z formularza kontaktowego',
    `Imię: ${input.firstName}`,
    `E-mail: ${input.email}`,
    `Temat: ${input.subject}`,
    '',
    input.message,
  ].join('\n')

  return { html, text }
}

export const sendContactEmail = async (
  input: ContactFormInput,
  config: ContactMailConfig,
): Promise<void> => {
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  })

  const { html, text } = buildContactMailContent(input)

  await transport.sendMail({
    from: `EvaPremium Kontakt <${config.user}>`,
    to: config.to,
    replyTo: input.email,
    subject: `[Kontakt] ${input.subject}`,
    html,
    text,
  })
}