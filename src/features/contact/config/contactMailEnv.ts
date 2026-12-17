import { z } from 'zod'

const DEFAULT_CONTACT_TO = 'evapremium.kontakt@gmail.com'

const contactMailEnvSchema = z.object({
  host: z.string().min(1).default('smtp.gmail.com'),
  port: z.coerce.number().int().positive().default(465),
  secure: z.boolean().default(true),
  user: z.string().email(),
  pass: z.string().min(8),
  to: z.string().email().default(DEFAULT_CONTACT_TO),
})

export type ContactMailConfig = z.infer<typeof contactMailEnvSchema>

export const getContactMailConfig = (): ContactMailConfig | null => {
  const secureFlag = process.env.SMTP_SECURE
  const parsed = contactMailEnvSchema.safeParse({
    host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
    port: process.env.SMTP_PORT ?? '465',
    secure: secureFlag === undefined ? true : secureFlag === 'true',
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    to: process.env.CONTACT_EMAIL_TO ?? DEFAULT_CONTACT_TO,
  })

  if (!parsed.success) {
    return null
  }

  return parsed.data
}

export const DEFAULT_CONTACT_EMAIL_TO = DEFAULT_CONTACT_TO