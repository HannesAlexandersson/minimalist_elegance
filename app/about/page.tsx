import Menu from '@/components/Navbar/Menu'
import PageTitle from '@/components/PageTitle/PageTitle'
/* import TextBlock from '@/components/TextSections/TextSections'
import Typography from '@/components/Typography/Typography'
import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { gql } from '@apollo/client'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { BLOCKS } from '@contentful/rich-text-types'
import { draftMode } from 'next/headers' */
/* const GET_ABOUT = gql`
  query GetData($preview: Boolean) {
    
  }
` */

export const metadata = {
  title: 'About',
}

const About = async () => {
  /* const { isEnabled } = draftMode()
  const client = isEnabled ? previewClient : apolloClient */

  /* const { data } = await client.query({
    query: GET_ABOUT,
    variables: {
      preview: isEnabled,
    },
  }) */
  return (
    <>
      <Menu withBg={true} />
      <main className='section-contain mt-20'>
        <PageTitle>Om oss</PageTitle>
        {/* fetch from cms */}
      </main>
    </>
  )
}

export default About
