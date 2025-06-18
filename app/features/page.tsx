import Menu from '@/components/Navbar/Menu'
import PageTitle from '@/components/PageTitle/PageTitle'

const Features = () => {
  return (
    <>
      <Menu withBg={false} />
      <main className='section-contain mt-20'>
        <PageTitle>Våra tjänster</PageTitle>
        <div className='flex flex-col py-12 md:py-20'></div>
      </main>
    </>
  )
}
export default Features
