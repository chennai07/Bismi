import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ServicesSection from '../components/Services'
import ContactCTA from '../components/ContactCTA'

export default function Services() {
  return <><Navbar /><main className="pt-[82px]"><div className="bg-[#14243A] py-16 text-center text-white"><div className="container"><p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#FF9D42]">Bismi Home Appliance Service</p><h1 className="mt-3 text-5xl">Appliance repair at your doorstep.</h1></div></div><ServicesSection /><ContactCTA /></main><Footer /></>
}
