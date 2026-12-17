import { z } from 'zod'

export const contactFormSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, 'Imię musi mieć co najmniej 2 znaki')
    .max(80),
  email: z.string().email('Podaj poprawny adres e-mail'),
  subject: z
    .string()
    .trim()
    .min(3, 'Temat jest za krótki')
    .max(200),
  message: z
    .string()
    .trim()
    .min(10, 'Wiadomość musi mieć co najmniej 10 znaków')
    .max(5000),
})

export type ContactFormInput = z.infer<typeof contactFormSchema>