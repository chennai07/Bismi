import './Services.css'
import { services } from '../data/services'
import ServiceCard from './ServiceCard'

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="services-heading">
        <span>WHAT WE REPAIR</span>
        <h2 aria-label="Expert Care for Every Home Appliance.">Expert Care for Every<br />Home Appliance.</h2>
        <p>Professional appliance repair services delivered right to your doorstep in Chennai.</p>
      </div>
      <div className="services-masonry">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  )
}
