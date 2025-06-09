import Button from '@/components/Button/Button'
import Menu from '@/components/Navbar/Menu'
import PageTitle from '@/components/PageTitle/PageTitle'
import Typography from '@/components/Typography/Typography'
import { OctagonX } from 'lucide-react'
import Link from 'next/link'

const NotFound = () => {
  return (
    <>
      <Menu />
      <main className='section-contain min-h-screen pt-20'>
        <PageTitle>404</PageTitle>
        <section className='mx-auto flex max-w-[500px] flex-col items-center gap-4 py-16 md:py-32'>
          <OctagonX size={200} color='secondaryAccent' />
          <Typography variant='h3'>Sidan kunde inte hittas</Typography>
          <Button className={'mt-8 w-full text-center'}>
            <Link href={'/'}>Gå tillbaka hem</Link>
          </Button>
        </section>
      </main>
    </>
  )
}

export default NotFound
