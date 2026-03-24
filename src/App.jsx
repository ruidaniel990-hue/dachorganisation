import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Platform from './components/Platform'
import ImmediateCare from './components/ImmediateCare'
import ServiceCatalog from './components/ServiceCatalog'
import WhyNow from './components/WhyNow'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Platform />
      <ImmediateCare />
      <ServiceCatalog />
      <WhyNow />
      <Footer />
    </div>
  )
}
