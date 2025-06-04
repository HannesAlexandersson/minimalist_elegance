

/* import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/Button/Button'
import Typography from '@/components/Typography/Typography'
import { ContentfulLivePreview } from '@contentful/live-preview' */

/* export type HeroSectionProps = {
  hero: {
    sys: {
      id: string
    }
    title: string
    paragraph: string
    image: {
      url: string
    }
  }
} */

const Herosection = () => {
  

  return(    
    <main className='relative h-screen bg-black/30'>
     
    </main>   
  )


  /* return (
    <section className='relative h-screen bg-black/30'>
      <Image
        className='absolute -z-10 object-cover'
        src={hero?.image?.url ?? ''}
        alt={'Hero image'}
        fill
        priority={true}
        {...ContentfulLivePreview.getProps({
          entryId: hero.sys.id,
          fieldId: 'image',
          locale: 'en-US',
        })}
      />

      <div className='mx-auto flex h-full max-w-[1440px] items-end justify-center px-6 pb-24 sm:items-center sm:pb-0 sm:pt-24'>
        <div className='flex flex-col items-center gap-12 text-center text-white'>
          <div className='flex flex-col items-center gap-2 md:gap-4'>
            <Typography
              {...ContentfulLivePreview.getProps({
                entryId: hero.sys.id,
                fieldId: 'title',
                locale: 'en-US',
              })}
              variant='h1'
              className={'text-4xl sm:text-5xl lg:text-8xl'}
            >
              {hero?.title}
            </Typography>
            <Typography
              {...ContentfulLivePreview.getProps({
                entryId: hero.sys.id,
                fieldId: 'paragraph',
                locale: 'en-US',
              })}
              className={'max-w-[600px] text-center lg:text-xl'}
            >
              {hero?.paragraph}
            </Typography>
          </div>
          <Button
            className='w-full sm:w-fit'
            variant='outlined-secondary'           
          >
            <Link href={'/features'}>Läs mer om våra erbjudanden</Link>
          </Button>
        </div>
      </div>
    </section>
  ) */
}

export default Herosection