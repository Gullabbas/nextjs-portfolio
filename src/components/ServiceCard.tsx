'use client'

import { Service } from '@/data'
import styles from './ServiceCard.module.css'

interface ServiceCardProps {
  service: Service
  onHover: (key: Service['key']) => void
  onLeave: () => void
  onContactClick?: () => void
  fullWidth?: boolean
}

export default function ServiceCard({
  service,
  onHover,
  onLeave,
  onContactClick,
  fullWidth = false,
}: ServiceCardProps) {
  const cardContent = (
    <>
      <span className={styles.icon} style={{ filter: `drop-shadow(0 0 8px ${service.color})` }}>
        {service.icon}
      </span>
      <div className={styles.title}>{service.title}</div>
      <div className={styles.desc}>{service.desc}</div>
      <span className={styles.arrow} style={{ color: service.color }}>→</span>
    </>
  )

  const commonProps = {
    className: `${styles.card} ${fullWidth ? styles.fullWidth : ''}`,
    style: { '--c': service.color } as React.CSSProperties,
    onMouseEnter: () => onHover(service.key),
    onMouseLeave: onLeave,
  }

  if (service.href) {
    return (
      <a href={service.href} target="_blank" rel="noopener noreferrer" {...commonProps}>
        {cardContent}
      </a>
    )
  }

  if (service.onClick === 'contact') {
    return (
      <div {...commonProps} onClick={onContactClick} style={{ ...commonProps.style, cursor: 'pointer' }}>
        {cardContent}
      </div>
    )
  }

  return (
    <div {...commonProps}>
      {cardContent}
    </div>
  )
}
