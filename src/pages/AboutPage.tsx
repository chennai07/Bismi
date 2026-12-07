import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import About from '../components/About'
import WhyChooseUs from '../components/WhyChooseUs'
import ContactCTA from '../components/ContactCTA'

export default function AboutPage() {
  return <><Navbar /><main className="pt-[82px]"><About /><WhyChooseUs /><ContactCTA /></main><Footer /></>
}
