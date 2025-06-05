import Button from '@/components/Button/Button';
import Typography from '@/components/Typography/Typography';
import Image from 'next/image';
import Link from 'next/link';
//import { ContentfulLivePreview } from '@contentful/live-preview'

 interface HeroProps {
  heroTitle: string;
  heroText: {
    json: any;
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
  const { heroTitle, heroText, heroImage, heroCtaPrimary, heroCtaSecondary, sys } = data;
 
  return(
    <section className='relative h-screen bg-primaryBg'>
      
      <div className='absolute inset-0 flex flex-col items-center justify-center'>
        <Typography variant="h1" className='text-primaryText font-inria-sherif mb-4'>
          {heroTitle}
        </Typography>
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