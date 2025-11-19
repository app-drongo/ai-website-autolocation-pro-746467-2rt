import Hero from '@/components/sections/home/Hero'
import Productshowcase from '@/components/sections/home/Productshowcase'
import Contact from '@/components/sections/home/Contact'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="product-showcase">
        <Productshowcase />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </>
  )
}