'use client'

import { useState, useRef, useEffect } from 'react'
import { SERVICES, ServiceKey } from '@/data'
import Character from './Character'
import ServiceCard from './ServiceCard'
import ContactSection from './ContactSection'
import styles from './ServicesZone.module.css'

export default function ServicesZone() {
  const [activeState, setActiveState] = useState<ServiceKey>('idle')
  const [contactOpen, setContactOpen] = useState(false)

  const handleHover = (key: ServiceKey) => setActiveState(key)
  const handleLeave = () => setActiveState('idle')

  const handleContactClick = () => {
    setContactOpen(true)
    setTimeout(() => {
      const el = document.getElementById('contact-section')
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 100)
  }

  // Welcome bubble on load
  useEffect(() => {
    setActiveState('idle')
    const timer = setTimeout(() => setActiveState('idle'), 2800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className={styles.zone}>
        {/* Character — LEFT */}
        <Character activeState={activeState} />

        {/* All cards — RIGHT in 2-column grid */}
        <div className={styles.cardGrid}>
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.key}
              service={service}
              onHover={handleHover}
              onLeave={handleLeave}
              onContactClick={handleContactClick}
              fullWidth={service.key === 'contact'}
            />
          ))}
        </div>
      </div>

      <ContactSection isOpen={contactOpen} />
    </>
  )
}
