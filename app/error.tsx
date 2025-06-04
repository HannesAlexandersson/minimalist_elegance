'use client'

import PageTitle from '@/components/PageTitle/PageTitle'
import Typography from '@/components/Typography/Typography'
import Button from '@/components/Button/Button'
import Menu from '@/components/Navbar/Menu'
import { OctagonX } from 'lucide-react'
import Link from 'next/link'

type ErrorProps = {
  error: Error
  reset: () => void
}
export default function Error({ error, reset }: ErrorProps) {
  console.error('An error occurred:', error)
  if (error instanceof Error) {
    console.error('Error message:', error.message)
  }
  return (
    <>
      <Menu />
      <main className='section-contain mt-20 min-h-screen'>
        <PageTitle>FEL</PageTitle>
        <section className='mx-auto my-16 flex max-w-[500px] flex-col items-center gap-4 text-center md:my-32'>
          <OctagonX size={200} />
          <Typography variant='h3'>Sidan kunde inte laddas</Typography>
          <Typography className={'text-center'}>
            Ett fel uppstod och sidan laddades inte ordentligt. Testa att ladda
            om sidan med knappen eller återgå till startsidan.
          </Typography>
          <div className='mt-8 flex w-full flex-col gap-4 sm:flex-row'>
            <Button className={'grow text-center'}>
              <Link href={'/'}>Gå tillbaka hem</Link>
            </Button>
            <Button className={'grow'} onClick={() => reset()}>
              Ladda om sidan
            </Button>
          </div>
        </section>
      </main>
    </>
  )
}