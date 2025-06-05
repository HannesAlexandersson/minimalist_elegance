import Button from '@/components/Button/Button';
import Divider from '@/components/Divider/Divider';
import Typography from '@/components/Typography/Typography';
import Image from 'next/image';
import Link from 'next/link';
//import { ContentfulLivePreview } from '@contentful/live-preview'
import { HeroProps } from './HeroSection.types';

 

const Herosection = ( data: HeroProps ) => {
  const { heroTitle, heroText, heroImage, heroCtaPrimary, heroCtaSecondary } = data;
 
  return(
    <section className='relative h-screen bg-primaryBg'>
      <div className='absolute inset-0 flex items-center justify-center px-8'>
        <Image
          src={heroImage.url}
          alt={heroTitle}
          width={600}
          height={600}
          className='object-center z-10 '
          priority
        />
      </div>
      <div className='absolute inset-0 flex flex-col items-center justify-center'>
        <Typography variant="h1" className='text-primaryText font-poppins font-normal text-3xl md:text-4xl lg:text-[64px] mb-4'>
          {heroTitle}
        </Typography>
        <div className='mt-4 mb-6 max-w-2xl text-center'>
          <Divider variant="gradient" />
        </div>
          {heroText.json.content.map((item, index: number) => (
        <Typography key={index} variant='p' className='text-secondaryText font-inria-sherif font-normal mb-8 text-lg text-wrap lg:text-[24px] lg:tracking-[1%] xl:text-[32px] xl:tracking-[2%] text-center'>           
            {item.content[0].value}
        </Typography>
          ))}
        <div className='flex flex-col justify-center gap-4 mt-24 lg:mt-12 lg:flex-row '>
          <Link href="/contact">
            <Button variant="primary" className='w-45'>{heroCtaPrimary}</Button>
          </Link>
          <Link href="/about">
            <Button variant="secondary" className='w-45'>{heroCtaSecondary}</Button>
          </Link>
        </div>
      </div>
      <div className='absolute bottom-1 w-full overflow-hidden'>
        <Image
          src="/images/wave.png"
          alt="Background Image"
          width={1400}
          height={200}
          className='w-full'
          priority
        />
      </div>
    </section>
  );
}

export default Herosection