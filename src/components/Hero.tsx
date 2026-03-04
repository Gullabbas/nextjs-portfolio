import { PROFILE } from '@/data'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.badge}>
        <span className={styles.dot}></span>
        AVAILABLE FOR PROJECTS
      </div>
      <h1 className={styles.title}>
        <span className={styles.line1}>Hey There! 👋 Welcome!</span>
        <span className={styles.line2}>I&apos;m {PROFILE.name}</span>
      </h1>
      <p className={styles.sub}>Graphic · Web · App · Figma Designer</p>
      <p className={styles.exp}>⚡ {PROFILE.experience}</p>
    </section>
  )
}
