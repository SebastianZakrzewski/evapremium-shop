import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

const hosts = [
  process.env.SMTP_HOST,
  'serwer2585406.home.pl',
].filter(Boolean)

const users = [process.env.SMTP_USER, 'kontakt@evapremium.pl', 'kontakt'].filter(
  Boolean,
)

const profiles = [
  { port: 465, secure: true },
  { port: 587, secure: false },
]

for (const host of [...new Set(hosts)]) {
  for (const user of [...new Set(users)]) {
    for (const profile of profiles) {
      const transport = nodemailer.createTransport({
        host,
        port: profile.port,
        secure: profile.secure,
        auth: {
          user,
          pass: process.env.SMTP_PASS,
        },
      })

      try {
        await transport.verify()
        console.log(`OK verify: ${host} user=${user} port=${profile.port} secure=${profile.secure}`)
        process.exit(0)
      } catch (error) {
        console.log(
          `FAIL ${host} user=${user} port=${profile.port}:`,
          error instanceof Error ? error.message : error,
        )
      }
    }
  }
}

process.exit(1)