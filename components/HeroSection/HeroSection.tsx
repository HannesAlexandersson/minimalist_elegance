import Button from '@/components/Button/Button';
import Divider from '@/components/Divider/Divider';
import Typography from '@/components/Typography/Typography';
import Image from 'next/image';
import Link from 'next/link';
//import { ContentfulLivePreview } from '@contentful/live-preview'

 interface HeroProps {
  heroTitle: string;
  heroText: {
    json: {
      content: Array<{
        content: Array<{
          value: string;
        }>;
      }>;
    }
  };
  heroImage: {
    url: string;
  };
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  sys: {
    __typename: string;
  };
}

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
          className='object-center '
          priority
        />
      </div>
      <div className='absolute inset-0 flex flex-col items-center justify-center'>
        <Typography variant="h1" className='text-primaryText font-poppins font-normal text-[64px] mb-4'>
          {heroTitle}
        </Typography>
        <div className='mt-4 mb-6 max-w-2xl text-center'>
          <Divider variant="gradient" />
        </div>
          {heroText.json.content.map((item, index: number) => (
        <Typography key={index} variant='p' className='text-secondaryText font-inria-sherif font-normal text-[32px] tracking-[2%] mb-8'>           
            {item.content[0].value}
        </Typography>
          ))}
        <div className='flex justify-center gap-4'>
          <Link href="/contact">
            <Button variant="primary">{heroCtaPrimary}</Button>
          </Link>
          <Link href="/about">
            <Button variant="secondary">{heroCtaSecondary}</Button>
          </Link>
        </div>
      </div>
        
    </section>
  );
}

export default Herosection