'use client'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import BackgroundCanvas from '../BackgroundCanvas/BackgroundCanvas'

const FooterModel = dynamic(() => import('@/components/Model/ModelCanvas'), {
  ssr: false,
})
interface HeroData {
  backgroundText?: string
}
const Herosection = (heroData: HeroData) => {
  const footerBackgroundText = heroData.backgroundText || ''

  return (
    <section className='bg-primaryBgDark relative z-0 h-screen pt-10'>
      <div className='bg-primaryBgDark z-0 h-full w-full overflow-hidden'>
        <div className='relative flex h-full min-h-[300px] w-full flex-col items-center justify-center'>
          {/* Background Text */}
          <Image
            src={footerBackgroundText}
            alt='Footer Background Text'
            width={600}
            height={600}
            className='absolute top-15 left-1/2 z-1 -translate-x-1/2 object-contain'
          />

          {/* Background stars, filling space */}
          <div className='absolute inset-0 z-5 h-full w-full'>
            <BackgroundCanvas />
          </div>

          {/* 3D Model */}
          <div className='relative z-10 h-[350px] w-full'>
            <FooterModel />
          </div>
        </div>

        <div className='absolute bottom-0 z-10 w-full overflow-hidden'>
          <Image
            src='/images/wave.png'
            alt='Background Image'
            width={1400}
            height={100}
            className='z-99 w-full translate-y-[55px]'
            priority
          />
        </div>
      </div>
    </section>
  )
}

export default Herosection
