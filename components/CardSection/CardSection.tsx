import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { cn } from '@/utils/utils'
import { gql } from '@apollo/client'
import { draftMode } from 'next/headers'
import ServiceCard from '../ServiceCard/ServiceCard'
import { CardData, CardSectionProps } from './CardSection.types'

const GET_CARDS_DATA = gql`
  query GetData($preview: Boolean) {
    serviceCardsCollection(limit: 10, preview: $preview) {
      items {
        sys {
          id
        }
        cardTitle
        cardText
        nameOfIcon
        order
      }
    }
  }
`

const CardSection = async ({ ...className }: CardSectionProps) => {
  const { isEnabled } = await draftMode()
  const client = isEnabled ? previewClient : apolloClient

  const { data } = await client.query({
    query: GET_CARDS_DATA,
    variables: {
      preview: isEnabled,
    },
  })

  const cardsData: CardData[] = data?.serviceCardsCollection?.items
  return (
    <div
      className={cn(
        'mx-6 grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 lg:mx-12',
        className,
      )}
    >
      {cardsData.map(card => (
        <ServiceCard
          key={card.order}
          cardTitle={card.cardTitle}
          cardText={card.cardText}
          iconName={card.nameOfIcon}
          order={card.order}
        />
      ))}
    </div>
  )
}

export default CardSection
