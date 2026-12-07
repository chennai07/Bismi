import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Service } from '../data/services'
import ApplianceImage from './ApplianceImage'

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.article
      id={service.id}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .12 }}
      whileHover={reduceMotion ? undefined : { y: -7 }}
      transition={{ delay: reduceMotion ? 0 : index * .06, duration: .45, ease: [.22, 1, .36, 1] }}
      className={`service-card ${service.layoutClass}`}
    >
      <ApplianceImage src={service.image} alt={`${service.shortName} in a modern home`} fill className="service-image" />
      <div className="service-overlay" aria-hidden="true" />
      <span className="service-number">0{index + 1}</span>
      <Link to={`/contact?appliance=${service.id}`} className="quote-button">REQUEST A QUOTE</Link>
      <div className="service-content">
        <span className="service-category">{service.shortName.toUpperCase()}</span>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
      </div>
      <Link to={`/contact?appliance=${service.id}`} className="service-arrow" aria-label={`Request ${service.name}`}>
        <ArrowUpRight size={25} />
      </Link>
    </motion.article>
  )
}
