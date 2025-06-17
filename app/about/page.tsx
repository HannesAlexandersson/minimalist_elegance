import Menu from '@/components/Navbar/Menu'
import PageTitle from '@/components/PageTitle/PageTitle'
import Roadmap from '@/components/Roadmap/Roadmap'
//import CenterTextBlock from '@/components/TextSections/CenterTextSection'
import StoryBoard from '@/components/StoryBoard/StoryBoard'
import { StoryBoardProps } from '@/components/StoryBoard/StoryBoard.types'
import { BlockProps } from '@/components/TextSections/TextSection.types'
import TextBlock from '@/components/TextSections/TextSections'
import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { GET_ABOUT } from '@/queries/getAbout'
import { DataProps } from '@/utils/globalTypes'
import { ContentfulLivePreview } from '@contentful/live-preview'
import { draftMode } from 'next/headers'
import { BulletProps } from './about.types'

export const metadata = {
  title: 'About',
}

const About = async () => {
  const { isEnabled } = await draftMode()
  const client = isEnabled ? previewClient : apolloClient

  const { data } = await client.query({
    query: GET_ABOUT,
    variables: {
      preview: isEnabled,
    },
  })

  const centerPretext = data?.aboutCenterPreTextCollection?.items[0] || []
  const centerPretextMapping: StoryBoardProps = {
    textsections: {
      sys: centerPretext?.sys,
      sectionSubText: centerPretext?.sectionSubTitle || '',
      sectionHeadText: centerPretext?.sectionTitle || '',
      text: centerPretext?.sectionText?.json || '',
      image: {
        url: centerPretext?.sectionImage.url || {},
        description: centerPretext?.sectionImage.description || '',
        sys: centerPretext?.sectionImage.sys || {},
      },
    },
  }
  const aboutTextSections: DataProps[] =
    data?.aboutTextSectionsCollection?.items || []
  const aboutTextMapping: BlockProps[] = aboutTextSections
    ?.map(block => ({
      sectionTitle: block.sectionTitle,
      sectionText: block.sectionText,
      sectionImage: block.sectionImage,
      sys: block?.sys, // keep sys as ContentfulSys for Contentful Live Preview
      order: block?.order,
    }))
    ?.sort((a, b) => a.order - b.order)

  const roadmapTexts: BulletProps[] = data?.roadmapTextsCollection?.items || []
  return (
    <>
      <Menu withBg={true} />
      <main className='section-contain mt-20'>
        <PageTitle>Om oss</PageTitle>
        <div className='flex flex-col gap-8 py-12 md:py-20'>
          {/*  {centerPretext && (
            <CenterTextBlock
              className='my-8 lg:my-10'
              block={centerPretext}
              showImage={true}
              {...ContentfulLivePreview.getProps({
                entryId: data?.aboutCenterPreTextCollection?.items[0]?.sys?.id,
                fieldId: 'paragraph',
                locale: 'sv-SE',
              })}
            />
          )} */}
          {centerPretext && (
            <StoryBoard
              textsections={centerPretextMapping.textsections}
              {...ContentfulLivePreview.getProps({
                entryId: centerPretext?.sys?.id,
                fieldId: 'paragraph',
                locale: 'sv-SE',
              })}
            />
          )}
          {aboutTextMapping &&
            aboutTextMapping.map(block => (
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
          {roadmapTexts && <Roadmap bullets={roadmapTexts} />}
        </div>
      </main>
    </>
  )
}

export default About
