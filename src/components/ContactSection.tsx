'use client'

import { PROFILE } from '@/data'
import styles from './ContactSection.module.css'

interface ContactSectionProps {
  isOpen: boolean
}

export default function ContactSection({ isOpen }: ContactSectionProps) {
  return (
    <div id="contact-section" className={`${styles.section} ${isOpen ? styles.open : ''}`}>
      <div className={styles.box}>
        {/* Left: Contact details */}
        <div className={styles.left}>
          <h2 className={styles.title}>Let&apos;s Connect</h2>
          <p className={styles.sub}>Available for freelance &amp; full-time projects worldwide</p>

          <div className={styles.item}>
            <div className={styles.ico}>👤</div>
            <div>
              <div className={styles.label}>Name</div>
              <div className={styles.val}>{PROFILE.name}</div>
            </div>
          </div>

          <div className={styles.item}>
            <div className={styles.ico}>📱</div>
            <div>
              <div className={styles.label}>Cell Number</div>
              <div className={styles.val}>{PROFILE.phone}</div>
            </div>
          </div>

          <div className={styles.item}>
            <div className={styles.ico}>💬</div>
            <div>
              <div className={styles.label}>WhatsApp</div>
              <div className={styles.val}>{PROFILE.phone}</div>
            </div>
          </div>

          <div className={styles.item}>
            <div className={styles.ico}>🎯</div>
            <div>
              <div className={styles.label}>Fiverr</div>
              <div className={styles.val}>fiverr.com/muhammadraza707</div>
            </div>
          </div>

          <div className={styles.item}>
            <div className={styles.ico}>🎨</div>
            <div>
              <div className={styles.label}>Behance Portfolio</div>
              <div className={styles.val}>behance.net/muhammadrazaa707</div>
            </div>
          </div>
        </div>

        {/* Right: CTA */}
        <div className={styles.right}>
          <div className={styles.phoneAni}>📞</div>
          <div className={styles.name}>{PROFILE.name}</div>
          <div className={styles.role}>CREATIVE DESIGNER &amp; DEVELOPER</div>
          <a
            href={PROFILE.whatsappUrl}
            className={styles.waBtn}
            target="_blank"
            rel="noopener noreferrer"
          >
            💬 WhatsApp Me Now
          </a>
        </div>
      </div>
    </div>
  )
}
