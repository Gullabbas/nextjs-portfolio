'use client'

import { PROFILE } from '@/data'
import styles from './Navbar.module.css'

export default function Navbar() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const openContact = () => {
    const el = document.getElementById('contact-section')
    if (el) {
      el.classList.add('open')
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>MR.</div>
      <div className={styles.navRight}>
        <div className={styles.navLinks}>
          <button onClick={scrollToTop}>Home</button>
          <a href={PROFILE.fiverrUrl} target="_blank" rel="noopener noreferrer">Fiverr</a>
          <a href={PROFILE.behanceUrl} target="_blank" rel="noopener noreferrer">Behance</a>
          <button onClick={openContact}>Contact</button>
        </div>
        <div className={styles.navBadge}>⭐ LEVEL 2 · TOP RATED ELIGIBLE</div>
      </div>
    </nav>
  )
}
