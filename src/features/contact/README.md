# Formularz kontaktowy (SMTP)

Wiadomości z `/kontakt` trafiają na skrzynkę ustawioną w `CONTACT_EMAIL_TO` (domyślnie `evapremium.kontakt@gmail.com`) przez SMTP — bez Resend.

## Zmienne środowiskowe (Vercel / `.env`)

Gmail (zalecane przy skrzynce `evapremium.kontakt@gmail.com`):

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=evapremium.kontakt@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx
CONTACT_EMAIL_TO=evapremium.kontakt@gmail.com
```

`SMTP_PASS` to **hasło aplikacji** z Google (konto Google → Bezpieczeństwo → Weryfikacja dwuetapowa → Hasła aplikacji), nie zwykłe hasło do konta.

### home.pl (evapremium.pl)

W panelu: **Poczta** → skrzynka `kontakt@evapremium.pl` → **Opcje** → **Serwery pocztowe**.

Dla hostingu **serwer2585406** (widoczny przy skrzynce w panelu):

```env
SMTP_HOST=serwer2585406.home.pl
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=kontakt@evapremium.pl
SMTP_PASS=<hasło skrzynki z panelu>
CONTACT_EMAIL_TO=evapremium.kontakt@gmail.com
```

Hasło ustawisz w: **Opcje** → **Edytuj konto pocztowe** → **Zmień hasło** (to samo trafia do `SMTP_PASS`).

Wiadomości z formularza trafiają na `CONTACT_EMAIL_TO`; nadawca SMTP to `kontakt@evapremium.pl`, a **Reply-To** to e-mail klienta z formularza.

Inny hosting SMTP działa tak samo — host/port bierz z **Serwery pocztowe** w panelu dostawcy.

## API

`POST /api/contact`

```json
{
  "firstName": "Jan",
  "email": "jan@example.com",
  "subject": "Temat",
  "message": "Treść wiadomości..."
}
```

## Przykład w komponencie

Formularz w `src/components/contact-section.tsx` woła `/api/contact` po wysłaniu.