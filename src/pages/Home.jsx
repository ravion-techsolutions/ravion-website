import Hero from '../sections/Hero'
import About from '../sections/About'
import Services from '../sections/Services'
import WhyChooseUs from '../sections/WhyChooseUs'
import Process from '../sections/Process'
import Technologies from '../sections/Technologies'
import Faq from '../sections/Faq'
import Contact from '../sections/Contact'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Home() {
  useScrollReveal()

  return (
    <main id="main-content">
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Process />
      <Technologies />
      <Faq />
      <Contact />
    </main>
  )
}
