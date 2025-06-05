import Link from 'next/link'
import Image from 'next/image'
import Typography from '@/components/Typography/Typography'
import { cn } from '@/utils/utils'





type SectionProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode
}
const Section = ({ children, ...props }: SectionProps) => {
  return (
    <section {...props} className='flex flex-col gap-3'>
      {children}
    </section>
  )
}

type SectionTitleProps = React.HTMLAttributes<HTMLHeadingElement> & {
  children: React.ReactNode
}
const Title = ({ children, ...props }: SectionTitleProps) => {
  return (
    <Typography
      variant={'h4'}
      className={'text-xl font-semibold text-white'}
      {...props}
    >
      {children}
    </Typography>
  )
}

Section.Title = Title

type SectionContentProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode
}
const Content = ({ children, className, ...props }: SectionContentProps) => {
  return (
    <div className={cn('flex flex-col gap-2', className)} {...props}>
      {children}
    </div>
  )
}

Section.Content = Content
type FooterData = {
  sections: {
    sectionTitle: string
    linkTexts: string[]
  }[]
  partners: {
    partnerName: string
    partnerLogo: { url: string }
  }[]
  socialMedia: {
    socialMediaTitle: string
    socialMediaIcon: { url: string }
    linkToSocialmedia: string
  }[]
}

type FooterProps = {
  footerData: FooterData
}
const Footer = async({ footerData }: FooterProps) => { 
//const { footerTextSections, footerPartnerSections, footerSocialMediaSections } = props
type TextSection = {
  sectionTitle: string;
  linkTexts: string[];
};
type SocialMediaSection = {
  socialMediaTitle: string;
  socialMediaIcon: {
    url: string;
  };
  linkToSocialmedia: string;
};
/* type PartnerLogoSection = {
  partnerName: string;
  partnerLogo: {
    url: string;
  };
}; */
  return (
    <footer  className='bg-primaryBg text-primaryText'>
      {/* Main footer content */}
      <div className='px-6 py-12 md:px-24'>
        <div className='mx-auto flex gap-20 max-w-[1200px] flex-col md:flex-row md:justify-between'>
          
          {/* columns */}
          {footerData.sections.map((section: TextSection, index:number) => (
            <Section key={index}>
              <Section.Title className='text-primaryText underline'>{section.sectionTitle}</Section.Title>
              <Section.Content>
                {section.linkTexts.map((linkText, linkIndex) => (
                  <Link key={linkIndex} href={`/${linkText.toLowerCase().replace(/\s+/g, '-')}`}>
                    <Typography size='sm' className='text-secondaryText hover:text-slate-900 hover:underline transition-colors'>
                      {linkText}
                    </Typography>
                  </Link>
                ))}
              </Section.Content>
            </Section>
          ))}
      

          {/* Sociala medier */}
         
          <Section className='flex flex-col' >
          <Section.Title className='text-primaryText underline'>Sociala medier</Section.Title>
            { footerData.socialMedia.map((section: SocialMediaSection, index: number) => (
            <Section.Content key={index} className='flex items-start gap-4'>
              <a 
                href={section.linkToSocialmedia} 
                target='_blank' 
                rel='noopener noreferrer'
                className='flex items-center gap-2 text-secondaryText hover:text-slate-900 hover:underline transition-colors'
              >
                <Image
                  src={section.socialMediaIcon.url}
                  alt={section.socialMediaTitle}
                  width={24}
                  height={24}
                  className='h-6 w-6'
                />
                <Typography size='sm'>{section.socialMediaTitle}</Typography>
              </a>  
            </Section.Content>
          ))}
          </Section>


       
        </div>
      </div>

      {/* Partner logos section */}
      <div className='border-t border-gray-800 px-6 py-8 '>
        <div className='mx-auto max-w-[1200px]'>
          <div className='flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:justify-between'>
            {footerData.partners.map((partner, index) => (
              <div key={index} className='flex items-center gap-4'>
                {partner.partnerLogo && (
                  <Image
                    src={partner.partnerLogo.url}
                    alt={partner.partnerName}
                    width={100}
                    height={100}
                    loading='lazy'                    
                  />
                )}               
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer