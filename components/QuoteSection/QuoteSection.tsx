import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { cn } from '@/utils/utils'
import { gql } from '@apollo/client'
import { ContentfulLivePreview } from '@contentful/live-preview'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { BLOCKS, Node } from '@contentful/rich-text-types'
import { draftMode } from 'next/headers'
import { ReactNode } from 'react'
import Typography from '../Typography/Typography'
import { QuoteSectionProps, QuoteTextBlockProps } from './QuoteSection.types'

const GET_QUOTE_DATA = gql`
  query GetData($preview: Boolean) {
    landingPageQuoteCollection(limit: 1, preview: $preview) {
      items {
        sys {
          id
        }
        quoteTitle
        quoteText {
          json
        }
        quoteAuthor
      }
    }
  }
`

const QuoteTextBlock = ({
  block,
  className,
  ...props
}: QuoteTextBlockProps) => {
  const options = {
    renderNode: {
      [BLOCKS.PARAGRAPH]: (node: Node, children: ReactNode) => (
        <Typography
          variant='p'
          className='text-secondaryBg font-inria-sherif text-center text-[64px] leading-[80px] font-light italic'
        >
          {children}
        </Typography>
      ),
    },
  }

  return (
    <div className={cn('quote-text-block', className)} {...props}>
      {documentToReactComponents(block, options)}
    </div>
  )
}

export default async function QuoteSection({ classNames }: QuoteSectionProps) {
  const { isEnabled } = await draftMode()
  const client = isEnabled ? previewClient : apolloClient

  const { data } = await client.query({
    query: GET_QUOTE_DATA,
    variables: { preview: isEnabled },
  })

  const quoteItem = data?.landingPageQuoteCollection?.items?.[0]

  return (
    <section
      className={cn(
        'flex w-full flex-col items-center justify-center gap-7 bg-gradient-to-b from-[#6B62CC] via-[#9B53CC] to-[#CB43CB] lg:min-h-[718px]',
        classNames,
      )}
    >
      {quoteItem?.quoteText && (
        <div
          className='text-center'
          {...ContentfulLivePreview.getProps({
            entryId: quoteItem.sys.id,
            fieldId: 'quoteText',
            locale: 'en-US',
          })}
        >
          <QuoteTextBlock block={quoteItem.quoteText.json} />
        </div>
      )}

      {quoteItem?.quoteAuthor && (
        <Typography
          variant='p'
          className='text-secondaryBg font-inria-sherif text-center text-[32px] leading-normal font-light'
        >
          {quoteItem.quoteAuthor}
        </Typography>
      )}
    </section>
  )
}
