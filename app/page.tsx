/* import { draftMode } from 'next/headers'
import { gql } from '@apollo/client'
import apolloClient from '@/lib/apolloClient'
import { ContentfulLivePreview } from '@contentful/live-preview'
import previewClient from '@/lib/previewClient' */

import Herosection from '@/components/HeroSection/HeroSection'
import Menu from '@/components/Navbar/Menu'




export default async function Home() {
 // const { isEnabled } = await draftMode()
 // const client = isEnabled ? previewClient : apolloClient

  /* const { data } = await client.query({
    query: GET_DATA,
    variables: {
      preview: isEnabled,
    },
    next: { tags: ['hero'] },
  }) */


 

  return (
    <>
      <Menu withBg={false} />
      <main>
        <Herosection />
      </main>
    </>
  )
}

