import { DocumentRenderer } from '@keystatic/core/renderer'
import type { DocumentElement } from '@keystatic/core'

interface Props {
  document: DocumentElement[]
}

export default function BlogContent({ document }: Props) {
  return (
    <DocumentRenderer
      document={document}
      renderers={{
        block: {
          heading: ({ level, children }) => {
            if (level === 2) {
              return (
                <h2 className="text-xl sm:text-2xl font-bold text-[#2C1A0E] mt-8 mb-3">
                  {children}
                </h2>
              )
            }
            if (level === 3) {
              return (
                <h3 className="text-lg font-bold text-[#2C1A0E] mt-6 mb-2">
                  {children}
                </h3>
              )
            }
            return <h4 className="font-bold text-[#2C1A0E] mt-4 mb-2">{children}</h4>
          },
          paragraph: ({ children }) => (
            <p className="text-[#4A3018] text-base leading-[1.8]">{children}</p>
          ),
          list: ({ type, children }) =>
            type === 'unordered' ? (
              <ul className="space-y-2 my-2">{children}</ul>
            ) : (
              <ol className="space-y-2 my-2 list-decimal list-inside">{children}</ol>
            ),
          divider: () => <hr className="border-[#E8D9C4] my-6" />,
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-[#B5651D] pl-4 italic text-[#5C3D20] my-4">
              {children}
            </blockquote>
          ),
        },
        inline: {
          bold: ({ children }) => <strong className="font-semibold text-[#2C1A0E]">{children}</strong>,
          italic: ({ children }) => <em>{children}</em>,
          code: ({ children }) => (
            <code className="bg-[#F5EDE0] text-[#B5651D] px-1.5 py-0.5 rounded text-sm font-mono">
              {children}
            </code>
          ),
          link: ({ href, children }) => (
            <a
              href={href}
              className="text-[#B5651D] underline underline-offset-2 hover:text-[#9A5418] transition-colors"
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {children}
            </a>
          ),
        },
      }}
    />
  )
}
