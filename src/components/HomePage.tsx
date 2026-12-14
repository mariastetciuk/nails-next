// import dynamic from 'next/dynamic'
import Hero from '@/components/Hero'
import AboutUs from '@/components/Aboutus'
import Gallery from '@/components/Gallery/Swiper'
import Revievs from '@/components/Revievs'
import Price from '@/components/Price'
import Team from '@/components/Team'
import Awards from '@/components/Awards'


export default function HomePage({ locale }: { locale: 'cs' | 'uk' })  {
  return (
    <main className="mx-auto">
      <Hero />
      <Gallery locale={locale}/>
      <Price locale={locale}/>
      <AboutUs />
      <Revievs />
      <Awards />
      <Team />
    </main>
  )
}