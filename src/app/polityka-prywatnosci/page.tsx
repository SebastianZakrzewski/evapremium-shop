import type { Metadata } from 'next'
import {
  LegalDocumentShell,
  LegalSectionsBody,
  POLITYKA_EFFECTIVE_DATE,
  politykaPrywatnosciSections,
} from '@/features/legal'

export const metadata: Metadata = {
  title: 'Polityka Prywatności - EvaPremium',
  description:
    'Polityka prywatności sklepu EVAPREMIUM (www.evapremium.pl) – wersja z 16 grudnia 2026 r.',
}

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentShell
      pageTitle="Polityka prywatności"
      documentTitle="Polityka prywatności"
      effectiveDate={POLITYKA_EFFECTIVE_DATE}
    >
      <LegalSectionsBody sections={politykaPrywatnosciSections} />
    </LegalDocumentShell>
  )
}