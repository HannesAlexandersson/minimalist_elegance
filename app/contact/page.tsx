import ContactFormProvider from '@/components/ContactForm/ContactFormProvider'
import Menu from '@/components/Navbar/Menu'
import PageTitle from '@/components/PageTitle/PageTitle'
import { customerData } from '@/lib/customerData'

export const metadata = {
  title: 'Contact',
  description: `${customerData.contactMessage}`,
}

const Contact = () => {
  return (
    <>
      <Menu withBg={true} />
      <main className='section-contain mt-20'>
        <PageTitle>Kontakt</PageTitle>
        <div className='flex flex-col items-center justify-center'>
          <ContactFormProvider classNames='mb-20' />
        </div>
      </main>
    </>
  )
}
export default Contact
