import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ServicesZone from '@/components/ServicesZone'
import Footer from '@/components/Footer'
import MouseSparkle from '@/components/MouseSparkle'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Background */}
      <div className="bg-grid" />
      <div className="orb1" />
      <div className="orb2" />

      <MouseSparkle />
      <Navbar />

      <div className={styles.content}>
        <Hero />
        <ServicesZone />
      </div>

      <Footer />
    </main>
  )
}
