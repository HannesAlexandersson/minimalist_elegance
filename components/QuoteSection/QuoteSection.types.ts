import { Document } from '@contentful/rich-text-types'

export type QuoteTextBlockProps = {
  block: Document
  className?: string
} & React.HTMLAttributes<HTMLDivElement>

export interface QuoteSectionProps {
  classNames?: string
}
