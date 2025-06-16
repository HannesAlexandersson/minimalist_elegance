import apolloClient from '@/lib/apolloClient'
import previewClient from '@/lib/previewClient'
import { gql } from '@apollo/client'

import { draftMode } from 'next/headers'
import ContactForm from './ContactForm'
import { ContactFormData } from './ContactForm.types'

const GET_DATA = gql`
  query GetData($preview: Boolean) {
    contactFormCollection(limit: 5, preview: $preview) {
      items {
        formTitle
        subTitle
        from
        email
        message
        feedback
        receiverName
        receiverEmail
      }
    }
  }
`

const ContactFormProvider = async () => {
  const { isEnabled } = await draftMode()
  const client = isEnabled ? previewClient : apolloClient

  const { data } = await client.query({
    query: GET_DATA,
    variables: {
      preview: isEnabled,
    },
  })

  const formData: ContactFormData = data.contactFormCollection.items[0]

  return (
    <>
      <ContactForm formData={formData} />
    </>
  )
}

export default ContactFormProvider
