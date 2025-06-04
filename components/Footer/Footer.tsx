import Link from 'next/link'
import Typography from '@/components/Typography/Typography'
import Divider from '@/components/Divider/Divider'
import pageLinks from '@/lib/pageLinks'
import { cn } from '@/utils/utils'
import locations from '@/utils/locations'

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode
}
const Section = ({ children, ...props }: SectionProps) => {
  return (
    <section {...props} className='flex flex-col gap-2'>
      {children}
      <Divider className={'mt-1 bg-white'} />
    </section>
  )
}

type SectionTitleProps = React.HTMLAttributes<HTMLHeadingElement> & {
  children: React.ReactNode
}
const Title = ({ children, ...props }: SectionTitleProps) => {
  return (
    <Typography
      variant={'h3'}
      className={'text-xl uppercase text-white md:text-2xl'}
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
    <div className={cn('flex flex-col gap-1', className)} {...props}>
      {children}
    </div>
  )
}

Section.Content = Content

const Footer = ({ ...props }) => {
  return (
    <>      
      <footer {...props} className='bg-black px-6 py-8 text-white md:p-16'>
        <div className='mx-auto grid max-w-[1024px] gap-x-4 gap-y-6 sm:grid-cols-2 md:grid-cols-4'>
          <Section>
            <Section.Title>kontakt</Section.Title>
            <Section.Content>
              <a href='mailto:info@krogare.se'>info@krogare.se</a>
            </Section.Content>
          </Section>
          <Section>
            <Section.Title>info</Section.Title>
            <Section.Content>
              <Link href={'/allmanna-villkor'}>
                <Typography size='sm'>Allmänna villkor</Typography>
              </Link>
              <Link href={'/integritetspolicy'}>
                <Typography size='sm'>Integritetspolicy</Typography>
              </Link>
            </Section.Content>
          </Section>
          <Section>
            <Section.Title>meny</Section.Title>
            <Section.Content>
              {pageLinks.map(link => (
                <Link key={link.path} href={link.path}>
                  <Typography size='sm'>{link.title}</Typography>
                </Link>
              ))}
            </Section.Content>
          </Section>
          <Section>
            <Section.Title>besök oss</Section.Title>
            <Section.Content className={'gap-4'}>
              {locations.map(location => (
                <div key={location.address}>
                  <Typography className={'text-md font-medium md:text-lg'}>
                    {location.title}
                  </Typography>
                  <a
                    target='_blank'
                    href={`https://maps.google.com/?q=${location.address}`}
                  >
                    <Typography size='sm'>{location.address}</Typography>
                  </a>
                </div>
              ))}
            </Section.Content>
          </Section>
        </div>
      </footer>
    </>
  )
}

export default Footer