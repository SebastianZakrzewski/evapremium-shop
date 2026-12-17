import type { ReactNode } from 'react'

type LegalDocumentShellProps = {
  documentTitle: string
  pageTitle: string
  effectiveDate: string
  children: ReactNode
}

export const LegalDocumentShell = ({
  documentTitle,
  pageTitle,
  effectiveDate,
  children,
}: LegalDocumentShellProps) => (
  <div className="min-h-screen bg-[#FFFFFF]">
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-neutral-950 mb-8 text-center">{pageTitle}</h1>
        <div className="bg-[#FFFFFF] border border-neutral-200 rounded-lg shadow-lg p-8 space-y-8">
          <nav className="text-center mb-8 border-b border-neutral-200 pb-6">
            <p className="text-lg font-semibold text-neutral-900">{documentTitle}</p>e
            <p className="text-sm text-neutral-600 mt-2">EVAPREMIUM | www.evapremium.pl</p>
            <p className="text-sm text-neutral-600 mt-1">{effectiveDate}</p>
          </nav>
          {children}
        </div>
      </div>
    </div>
  </div>
)

type LegalSectionProps = {
  title: string
  children: ReactNode
}

export const LegalSection = ({ title, children }: LegalSectionProps) => (
  <section>
    <h2 className="text-2xl font-semibold text-neutral-950 mb-4">{title}</h2>
    <div className="text-neutral-700 leading-relaxed space-y-4">{children}</div>
  </section>
)

type LegalParagraphProps = {
  children: ReactNode
}

export const LegalParagraph = ({ children }: LegalParagraphProps) => (
  <p className="text-neutral-700 leading-relaxed">{children}</p>
)

const urlPattern = /(https?:\/\/[^\s),]+)/g

export const LegalTextWithLinks = ({ text }: { text: string }) => {
  const parts = text.split(urlPattern)
  return (
    <>
      {parts.map((part, index) =>
        urlPattern.test(part) ? (
          <a
            key={`${part}-${index}`}
            href={part}
            className="text-blue-600 hover:underline break-all"
            target="_blank"
            rel="noopener noreferrer"
          >
            {part}
          </a>
        ) : (
          <span key={`${part.slice(0, 12)}-${index}`}>{part}</span>
        ),
      )}
    </>
  )
}