# Legal (regulamin i polityka prywatności)

Treść dokumentów prawnych jest trzymana w `content/` i renderowana na stronach `/regulamin` oraz `/polityka-prywatnosci`.

```tsx
import {
  LegalDocumentShell,
  LegalSectionsBody,
  regulaminSections,
  REGULAMIN_EFFECTIVE_DATE,
} from '@/features/legal'

export default function Page() {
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
```

Aktualizacja treści: edytuj `content/regulamin2026.ts` lub `content/politykaPrywatnosci2026.ts` zgodnie z opublikowanym PDF (bez zmiany danych kontaktowych i rekwizytów).