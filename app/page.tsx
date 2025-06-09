import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { gql } from '@apollo/client'
//import { ContentfulLivePreview } from '@contentful/live-preview'
import { draftMode } from 'next/headers'

import CardSection from '@/components/CardSection/CardSection'
import Herosection from '@/components/HeroSection/HeroSection'
import LogoSliderSection from '@/components/LogoSliderSection/LogoSliderSection'
import Menu from '@/components/Navbar/Menu'
import QuoteSection from '@/components/QuoteSection/QuoteSection'

const GET_DATA = gql`
  query GetData($preview: Boolean) {
    heroSectionCollection(limit: 1, preview: $preview) {
      items {
        heroTitle
        heroText {
          json
        }
        heroImage {
          url
        }
        heroCtaPrimary
        heroCtaSecondary
        sys {
          __typename
        }
      }
    }
  }
`

export default async function Home() {
  const { isEnabled } = await draftMode()
  const client = isEnabled ? previewClient : apolloClient

  const { data } = await client.query({
    query: GET_DATA,
    variables: {
      preview: isEnabled,
    },
  })

  const heroData = data?.heroSectionCollection?.items[0]

  return (
    <>
      <Menu withBg={true} />
      <main>
        <Herosection
          heroTitle={heroData?.heroTitle}
          heroText={heroData?.heroText}
          heroImage={heroData?.heroImage}
          heroCtaPrimary={heroData?.heroCtaPrimary}
          heroCtaSecondary={heroData?.heroCtaSecondary}
          sys={heroData?.sys}
        />
        <div className='section-contain'>
          <CardSection className='my-4 lg:my-6' />
        </div>
        <QuoteSection classNames='my-8 lg:my-10 ' />
        <div className='section-contain'>
          <LogoSliderSection />
        </div>
      </main>
    </>
  )
}
