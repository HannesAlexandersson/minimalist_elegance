import ContactFormProvider from '@/components/ContactForm/ContactFormProvider'
import Menu from '@/components/Navbar/Menu'
import { customerData } from '@/lib/customerData'

export const metadata = {
  title: 'Contact',
  description: `${customerData.contactMessage}`,
}

const Contact = () => {
  return (
    <>
      <Menu withBg={true} />
      <main className='px-8 md:px-32'>
        <div className='wrapper flex flex-col items-center justify-center'>
          <div className='social-wrapper flex flex-col items-center justify-center gap-12'>
            <div className='relative z-0'>
              <ContactFormProvider />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
export default Contact
