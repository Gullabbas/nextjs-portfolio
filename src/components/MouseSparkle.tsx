'use client'

import { useEffect } from 'react'

const COLORS = ['#00d4ff', '#7c3aed', '#f59e0b', '#f472b6', '#10b981', '#a78bfa']

export default function MouseSparkle() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.04) return

      const p = document.createElement('div')
      p.className = 'ptcl'
      const s = Math.random() * 5 + 2
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      const tx = (Math.random() - 0.5) * 90
      const ty = (Math.random() - 0.5) * 90

      p.style.cssText = `
        width: ${s}px;
        height: ${s}px;
        background: ${color};
        left: ${e.clientX - s / 2}px;
        top: ${e.clientY - s / 2}px;
        --tx: ${tx}px;
        --ty: ${ty}px;
      `

      document.body.appendChild(p)
      setTimeout(() => p.remove(), 1000)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return null
}
