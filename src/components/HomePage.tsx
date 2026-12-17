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
      <Hero locale={locale} />
      <Gallery locale={locale}/>
      <Price locale={locale}/>
      <AboutUs locale={locale} />
      <Revievs locale={locale}/>
      <Awards locale={locale}/>
      <Team locale={locale}/>
    </main>
  )
}