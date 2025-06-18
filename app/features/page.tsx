import Menu from '@/components/Navbar/Menu'
import PageTitle from '@/components/PageTitle/PageTitle'
import CenterTextBlock from '@/components/TextSections/CenterTextSection'
import { BlockProps } from '@/components/TextSections/TextSection.types'
import TextBlock from '@/components/TextSections/TextSections'
import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { GET_FEATURES } from '@/queries'
import { DataProps } from '@/utils/globalTypes'
import { ContentfulLivePreview } from '@contentful/live-preview'
import { draftMode } from 'next/headers'

export const metadata = {
  title: 'Features',
  description: `Våra tjänster och erbjudanden`,
}

const Features = async () => {
  const { isEnabled } = await draftMode()
  const client = isEnabled ? previewClient : apolloClient

  const { data } = await client.query({
    query: GET_FEATURES,
    variables: {
      preview: isEnabled,
    },
  })

  const featuresData: DataProps[] = data?.featureTextSectionsCollection?.items
  const mappedFeaturesData: BlockProps[] = featuresData
    ?.map(section => ({
      sectionTitle: section.sectionTitle,
      sectionText: section.sectionText,
      sectionImage: section.sectionImage,
      order: section.order, // keep the order for layout purposes
      sys: section.sys, // keep sys for Contentful Live Preview
    }))
    ?.sort((a, b) => a.order - b.order)

  const centreTextData = data?.featureCentreTextCollection?.items || []
  const centreTextMapped: BlockProps = {
    sectionTitle: centreTextData[0].title,
    sectionText: centreTextData[0].textSection,
    sys: centreTextData[0].sys, // keep sys for Contentful Live Preview
    order: 0, // default order for center text
  }

  return (
    <>
      <Menu withBg={false} />
      <main className='section-contain mt-20'>
        <PageTitle>Våra tjänster</PageTitle>
        <div className='flex flex-col py-12 md:py-20'>
          {mappedFeaturesData &&
            mappedFeaturesData.map(block => (
              <TextBlock.Section
                key={block.order}
                className={'my-16 md:my-32'}
                reverse={block.order % 2 === 0 ? true : false}
              >
                <TextBlock block={block} showImage={true} />
              </TextBlock.Section>
            ))}
        </div>
        <div className='bg-primaryBg flex flex-col py-12 md:py-20'>
          {centreTextMapped && (
            <CenterTextBlock
              className='my-8 lg:my-10'
              block={centreTextMapped}
              showImage={false}
              {...ContentfulLivePreview.getProps({
                entryId:
                  data?.frontPageTextSectionsCollection?.items[0]?.sys?.id,
                fieldId: 'paragraph',
                locale: 'sv-SE',
              })}
            />
          )}
        </div>
      </main>
    </>
  )
}
export default Features
