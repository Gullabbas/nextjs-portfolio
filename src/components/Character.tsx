'use client'

import { useEffect, useRef } from 'react'
import {
  ServiceKey,
  TOOL_DRAWINGS,
  GLOW_COLORS,
  CHAR_TRANSFORMS,
  CHAR_FILTERS,
  BUBBLE_COLORS,
  BUBBLE_TEXT,
} from '@/data'
import styles from './Character.module.css'

interface CharacterProps {
  activeState: ServiceKey
}

export default function Character({ activeState }: CharacterProps) {
  const glowRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const bubbleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (glowRef.current) {
      glowRef.current.style.background = GLOW_COLORS[activeState]
    }
    if (imgRef.current) {
      imgRef.current.style.transform = CHAR_TRANSFORMS[activeState]
      imgRef.current.style.filter = CHAR_FILTERS[activeState]
    }
    if (bubbleRef.current) {
      const txt = BUBBLE_TEXT[activeState]
      if (txt) {
        bubbleRef.current.textContent = txt
        bubbleRef.current.style.color = BUBBLE_COLORS[activeState]
        bubbleRef.current.style.borderColor = BUBBLE_COLORS[activeState] + '44'
        bubbleRef.current.classList.add(styles.bubbleShow)
      } else {
        bubbleRef.current.classList.remove(styles.bubbleShow)
      }
    }
  }, [activeState])

  const toolSvg = TOOL_DRAWINGS[activeState]

  return (
    <div className={styles.charCol}>
      <div className={styles.charWrap}>
        <div className={styles.charGlow} ref={glowRef} />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src="/character.png"
          alt="Muhammad Raza"
          className={styles.charImg}
        />

        <div className={styles.speechBubble} ref={bubbleRef}>
          👋 Hover a card!
        </div>

        {toolSvg && (
          <svg
            className={styles.toolSvg}
            viewBox="0 0 300 420"
            xmlns="http://www.w3.org/2000/svg"
            dangerouslySetInnerHTML={{ __html: toolSvg }}
          />
        )}

        <div className={styles.charPlatform} />
      </div>
    </div>
  )
}
