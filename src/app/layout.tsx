import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Muhammad Raza — Creative Designer & Developer',
  description: 'Professional Graphic, Web, App & Figma Designer with 15 years of experience. Fiverr Level 2 Seller, Top Rated Eligible.',
  keywords: 'graphic design, web design, app design, figma, UI/UX, Muhammad Raza, Fiverr',
  openGraph: {
    title: 'Muhammad Raza — Creative Designer & Developer',
    description: 'Professional Graphic, Web, App & Figma Designer with 15 years of experience.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
