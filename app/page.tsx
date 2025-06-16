import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { gql } from '@apollo/client'
import { ContentfulLivePreview } from '@contentful/live-preview'
import { draftMode } from 'next/headers'

import CardSection from '@/components/CardSection/CardSection'
import Herosection from '@/components/HeroSection/HeroSection'
import LogoSliderSection from '@/components/LogoSliderSection/LogoSliderSection'
import Menu from '@/components/Navbar/Menu'
import QuoteSection from '@/components/QuoteSection/QuoteSection'
import CenterTextBlock from '@/components/TextSections/CenterTextSection'
import { BlockProps } from '@/components/TextSections/TextSection.types'
import TextBlock from '@/components/TextSections/TextSections'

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
    frontPageTextSectionsCollection(limit: 5, preview: $preview) {
      items {
        sys {
          id
        }
        sectionTitle
        sectionText {
          json
        }
        sectionImage {
          sys {
            id
          }
          url
        }
        order
      }
    }
    partnerLogoSliderPreTextCollection(limit: 1, preview: $preview) {
      items {
        textSectionHeader
        textSectionParagraf {
          json
        }
        order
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
  const frontPageTextSections = (data?.frontPageTextSectionsCollection?.items ??
    []) as BlockProps[]

  // Sort by order
  const sortedFrontPageTextSections = frontPageTextSections.sort(
    (a, b) => a.order - b.order,
  )

  // Get the one with order === 1
  const firstSection = sortedFrontPageTextSections.find(
    section => section.order === 1,
  )

  // Get the rest
  const otherSections = sortedFrontPageTextSections.filter(
    section => section.order !== 1,
  )

  const preTextSection = data?.partnerLogoSliderPreTextCollection?.items[0]

  const preTextMapping: BlockProps = {
    sectionTitle: preTextSection?.textSectionHeader,
    sectionText: preTextSection?.textSectionParagraf,
    order: preTextSection?.order,
  }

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
          {firstSection && (
            <CenterTextBlock
              className='my-8 lg:my-10'
              block={firstSection}
              showImage={false}
              {...ContentfulLivePreview.getProps({
                entryId:
                  data?.frontPageTextSectionsCollection?.items[0]?.sys?.id,
                fieldId: 'paragraph',
                locale: 'sv-SE',
              })}
            />
          )}
          <CardSection className='my-4 lg:my-6' />
        </div>
        <QuoteSection classNames='my-8 lg:my-10 ' />
        <div className='section-contain'>
          {otherSections &&
            otherSections.map(block => (
              <TextBlock.Section
                key={block.order}
                className={
                  'mx-auto my-16 max-w-[1440px] px-6 md:my-32 md:px-16'
                }
                reverse={block.order % 2 === 0 ? true : false}
              >
                <TextBlock block={block} showImage={true} />
              </TextBlock.Section>
            ))}

          <LogoSliderSection preTextData={preTextMapping} />
        </div>
      </main>
    </>
  )
}
