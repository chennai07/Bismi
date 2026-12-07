import Navbar from '../components/Navbar'
import HeroCarousel from '../components/HeroCarousel'
import ServiceSearch from '../components/ServiceSearch'
import Services from '../components/Services'
import WhyChooseUs from '../components/WhyChooseUs'
import HowItWorks from '../components/HowItWorks'
import About from '../components/About'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import ContactCTA from '../components/ContactCTA'
import Footer from '../components/Footer'

export default function Home() {
  return <><Navbar /><main><HeroCarousel /><ServiceSearch /><Services /><WhyChooseUs /><HowItWorks /><About /><Testimonials /><FAQ /><ContactCTA /></main><Footer /></>
}
