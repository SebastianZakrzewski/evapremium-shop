import {
  LegalParagraph,
  LegalSection,
  LegalTextWithLinks,
} from './LegalDocumentShell'
import type { LegalBlock } from '../content/regulamin2026'

type LegalSectionsBodyProps = {
  sections: { title: string; paragraphs: LegalBlock[] }[]
}

export const LegalSectionsBody = ({ sections }: LegalSectionsBodyProps) => (
  <>
    {sections.map((section) => (
      <LegalSection key={section.title} title={section.title}>
        {section.paragraphs.map((block, index) =>
          typeof block === 'string' ? (
            <LegalParagraph key={`${section.title}-${index}`}>
              <LegalTextWithLinks text={block} />
            </LegalParagraph>
          ) : (
            <h3
              key={`${section.title}-sub-${index}`}
              className="text-lg font-semibold text-neutral-900 pt-2"
            >
              {block.subtitle}
            </h3>
          ),
        )}
      </LegalSection>
    ))}
  </>
)