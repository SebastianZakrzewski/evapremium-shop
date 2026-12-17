import type { Metadata } from 'next'
import {
  LegalDocumentShell,
  LegalSectionsBody,
  REGULAMIN_EFFECTIVE_DATE,
  regulaminSections,
} from '@/features/legal'

export const metadata: Metadata = {
  title: 'Regulamin - EvaPremium',
  description:
    'Regulamin sklepu internetowego EVAPREMIUM (www.evapremium.pl) – wersja z 16 grudnia 2026 r.',
}

export default function TermsOfServicePage() {
  return (
    <LegalDocumentShell
      pageTitle="Regulamin"
      documentTitle="Regulamin sklepu internetowego"
      effectiveDate={REGULAMIN_EFFECTIVE_DATE}
    >
      <LegalSectionsBody sections={regulaminSections} />
    </LegalDocumentShell>
  )
}