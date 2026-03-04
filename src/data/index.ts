export const PROFILE = {
  name: 'Muhammad Raza',
  title: 'Creative Designer & Developer',
  experience: '15 Years of Award-Winning Experience',
  fiverrUrl: 'https://www.fiverr.com/muhammadraza707',
  behanceUrl: 'https://www.behance.net/muhammadrazaa707',
  phone: '+92 334 1816004',
  whatsappUrl: 'https://wa.me/923341816004',
}

export type ServiceKey =
  | 'idle'
  | 'graphic'
  | 'web'
  | 'app'
  | 'figma'
  | 'hire'
  | 'portfolio'
  | 'contact'

export interface Service {
  key: ServiceKey
  icon: string
  title: string
  desc: string
  color: string
  href?: string
  onClick?: string
  bubbleText: string
}

export const SERVICES: Service[] = [
  {
    key: 'graphic',
    icon: '🎨',
    title: 'Graphic Design',
    desc: 'Logos · Branding · Print · Illustrations · Visual Identity',
    color: '#ff6b6b',
    bubbleText: '🎨 Creating Graphics!',
  },
  {
    key: 'web',
    icon: '💻',
    title: 'Web Design',
    desc: 'UI/UX · Responsive Websites · Landing Pages · Themes',
    color: '#00d4ff',
    bubbleText: '💻 Coding a Website!',
  },
  {
    key: 'app',
    icon: '📱',
    title: 'App Design',
    desc: 'iOS · Android · Cross-Platform · User Experience Flows',
    color: '#a78bfa',
    bubbleText: '📱 Designing an App!',
  },
  {
    key: 'figma',
    icon: '🖼️',
    title: 'Figma Design',
    desc: 'Prototypes · Components · Design Systems · Wireframes',
    color: '#f59e0b',
    bubbleText: '🖼️ Working in Figma!',
  },
  {
    key: 'hire',
    icon: '🤝',
    title: 'Hire Me',
    desc: 'Fiverr Level 2 Seller · Top Rated Eligible · 100% Satisfaction',
    color: '#10b981',
    href: 'https://www.fiverr.com/muhammadraza707',
    bubbleText: "🤝 Let's Work Together!",
  },
  {
    key: 'portfolio',
    icon: '🌟',
    title: 'Portfolio',
    desc: 'Behance · 200+ Delivered Projects · Global Clients',
    color: '#3b82f6',
    href: 'https://www.behance.net/muhammadrazaa707',
    bubbleText: '🌟 Check My Work!',
  },
  {
    key: 'contact',
    icon: '📞',
    title: 'Contact Us',
    desc: "Let's build something amazing together — reach out now!",
    color: '#f472b6',
    onClick: 'contact',
    bubbleText: '📞 Muhammad Raza',
  },
]

export const GLOW_COLORS: Record<ServiceKey, string> = {
  idle:      'radial-gradient(circle at 50% 55%, rgba(124,58,237,0.22) 0%, transparent 65%)',
  graphic:   'radial-gradient(circle at 50% 55%, rgba(255,107,107,0.3) 0%, transparent 65%)',
  web:       'radial-gradient(circle at 50% 55%, rgba(0,212,255,0.3) 0%, transparent 65%)',
  app:       'radial-gradient(circle at 50% 55%, rgba(167,139,250,0.3) 0%, transparent 65%)',
  figma:     'radial-gradient(circle at 50% 55%, rgba(245,158,11,0.3) 0%, transparent 65%)',
  hire:      'radial-gradient(circle at 50% 55%, rgba(16,185,129,0.3) 0%, transparent 65%)',
  portfolio: 'radial-gradient(circle at 50% 55%, rgba(59,130,246,0.3) 0%, transparent 65%)',
  contact:   'radial-gradient(circle at 50% 55%, rgba(244,114,182,0.3) 0%, transparent 65%)',
}

export const CHAR_TRANSFORMS: Record<ServiceKey, string> = {
  idle:      'scale(1) translateY(0)',
  graphic:   'scale(1.04) translateY(-8px)',
  web:       'scale(1.04) translateY(-7px)',
  app:       'scale(1.04) translateY(-7px)',
  figma:     'scale(1.04) translateY(-8px)',
  hire:      'scale(1.06) translateY(-12px)',
  portfolio: 'scale(1.05) translateY(-10px)',
  contact:   'scale(1.05) translateY(-9px)',
}

export const CHAR_FILTERS: Record<ServiceKey, string> = {
  idle:      'drop-shadow(0 12px 45px rgba(0,0,0,0.55))',
  graphic:   'drop-shadow(0 18px 55px rgba(255,107,107,0.4)) drop-shadow(0 0 22px rgba(255,107,107,0.22))',
  web:       'drop-shadow(0 18px 55px rgba(0,212,255,0.4)) drop-shadow(0 0 22px rgba(0,212,255,0.22))',
  app:       'drop-shadow(0 18px 55px rgba(167,139,250,0.4)) drop-shadow(0 0 22px rgba(167,139,250,0.22))',
  figma:     'drop-shadow(0 18px 55px rgba(245,158,11,0.4)) drop-shadow(0 0 22px rgba(245,158,11,0.22))',
  hire:      'drop-shadow(0 20px 60px rgba(16,185,129,0.45)) drop-shadow(0 0 28px rgba(16,185,129,0.28))',
  portfolio: 'drop-shadow(0 18px 55px rgba(59,130,246,0.42)) drop-shadow(0 0 24px rgba(59,130,246,0.24))',
  contact:   'drop-shadow(0 18px 55px rgba(244,114,182,0.42)) drop-shadow(0 0 24px rgba(244,114,182,0.24))',
}

export const BUBBLE_COLORS: Record<ServiceKey, string> = {
  idle:      '#00d4ff',
  graphic:   '#ff6b6b',
  web:       '#00d4ff',
  app:       '#a78bfa',
  figma:     '#f59e0b',
  hire:      '#10b981',
  portfolio: '#3b82f6',
  contact:   '#f472b6',
}

export const BUBBLE_TEXT: Record<ServiceKey, string> = {
  idle:      '',
  graphic:   '🎨 Creating Graphics!',
  web:       '💻 Coding a Website!',
  app:       '📱 Designing an App!',
  figma:     '🖼️ Working in Figma!',
  hire:      "🤝 Let's Work Together!",
  portfolio: '🌟 Check My Work!',
  contact:   '📞 Muhammad Raza',
}

export const TOOL_DRAWINGS: Record<ServiceKey, string> = {
  idle: '',
  graphic: `
    <rect x="18" y="55" width="72" height="58" rx="5" fill="#1a1040" stroke="#ff6b6b" stroke-width="1.5"/>
    <rect x="22" y="59" width="64" height="50" rx="3" fill="#0d0828"/>
    <path d="M26 75 Q45 66 64 75 Q73 80 82 73" stroke="#ff6b6b" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-dasharray="60" stroke-dashoffset="60">
      <animate attributeName="stroke-dashoffset" from="60" to="0" dur="0.6s" fill="freeze"/>
    </path>
    <path d="M26 85 Q43 80 60 85" stroke="#00d4ff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-dasharray="40" stroke-dashoffset="40">
      <animate attributeName="stroke-dashoffset" from="40" to="0" dur="0.5s" begin="0.3s" fill="freeze"/>
    </path>
    <path d="M26 94 Q40 91 58 94 Q67 97 76 93" stroke="#f59e0b" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="55" stroke-dashoffset="55">
      <animate attributeName="stroke-dashoffset" from="55" to="0" dur="0.5s" begin="0.5s" fill="freeze"/>
    </path>
    <circle cx="26" cy="106" r="5" fill="#ff6b6b"/>
    <circle cx="38" cy="106" r="5" fill="#00d4ff"/>
    <circle cx="50" cy="106" r="5" fill="#f59e0b"/>
    <circle cx="62" cy="106" r="5" fill="#10b981"/>
    <circle cx="74" cy="106" r="5" fill="#a78bfa"/>
    <line x1="100" y1="52" x2="84" y2="72" stroke="#c4a35a" stroke-width="3" stroke-linecap="round"/>
    <rect x="94" y="46" width="8" height="16" rx="3" fill="#fbbf24" transform="rotate(-38,98,54)"/>
    <text x="14" y="50" font-size="12" fill="#f59e0b" opacity="0.9">✦</text>
    <text x="98" y="48" font-size="9" fill="#ff6b6b">✦</text>
  `,
  web: `
    <rect x="14" y="50" width="90" height="68" rx="6" fill="#0d1224" stroke="#00d4ff" stroke-width="1.5"/>
    <rect x="18" y="54" width="82" height="56" rx="3" fill="#060a14"/>
    <rect x="6" y="116" width="106" height="8" rx="4" fill="#1a2040" stroke="#00d4ff" stroke-width="1"/>
    <text x="22" y="66" font-family="monospace" font-size="6.5" fill="#00d4ff">&lt;div class="hero"&gt;</text>
    <text x="26" y="76" font-family="monospace" font-size="6.5" fill="#a78bfa">  &lt;h1&gt;Design&lt;/h1&gt;</text>
    <text x="26" y="86" font-family="monospace" font-size="6.5" fill="#f59e0b">  .style {</text>
    <text x="30" y="96" font-family="monospace" font-size="6.5" fill="#10b981">    color:#fff;</text>
    <text x="26" y="106" font-family="monospace" font-size="6.5" fill="#f59e0b">  }</text>
    <rect x="54" y="63" width="2" height="9" fill="#00d4ff">
      <animate attributeName="opacity" values="1;0;1" dur="0.9s" repeatCount="indefinite"/>
    </rect>
    <text x="104" y="58" font-size="11" fill="#00d4ff" opacity="0.8">✦</text>
    <text x="8" y="50" font-size="9" fill="#a78bfa" opacity="0.6">✦</text>
  `,
  app: `
    <rect x="24" y="40" width="54" height="94" rx="10" fill="#0d1224" stroke="#a78bfa" stroke-width="2"/>
    <rect x="28" y="50" width="46" height="74" rx="4" fill="#060a14"/>
    <rect x="40" y="43" width="22" height="5" rx="2.5" fill="#1a1040"/>
    <rect x="30" y="52" width="42" height="9" rx="4" fill="#7c3aed"/>
    <text x="33" y="60" font-family="monospace" font-size="5.5" fill="white">My App</text>
    <rect x="30" y="64" width="30" height="5" rx="2.5" fill="rgba(167,139,250,0.35)"/>
    <rect x="30" y="72" width="42" height="4" rx="2" fill="rgba(167,139,250,0.18)"/>
    <rect x="30" y="79" width="34" height="4" rx="2" fill="rgba(167,139,250,0.18)"/>
    <rect x="30" y="86" width="42" height="4" rx="2" fill="rgba(167,139,250,0.18)"/>
    <rect x="30" y="95" width="42" height="13" rx="6" fill="#7c3aed" opacity="0.85"/>
    <text x="38" y="105" font-family="monospace" font-size="5.5" fill="white">Get Started</text>
    <rect x="40" y="119" width="22" height="3" rx="1.5" fill="rgba(167,139,250,0.4)"/>
    <line x1="86" y1="46" x2="72" y2="68" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="86" cy="45" r="4" fill="#f59e0b"/>
    <text x="88" y="42" font-size="10" fill="#a78bfa">✦</text>
  `,
  figma: `
    <rect x="14" y="44" width="84" height="76" rx="6" fill="#1a1040" stroke="#f59e0b" stroke-width="1.5"/>
    <rect x="24" y="52" width="24" height="24" rx="12" fill="#F24E1E" opacity="0.9"/>
    <rect x="52" y="52" width="38" height="16" rx="4" fill="#A259FF" opacity="0.85"/>
    <rect x="24" y="80" width="52" height="26" rx="5" fill="#1ABCFE" opacity="0.8"/>
    <rect x="80" y="76" width="16" height="16" rx="3" fill="#0ACF83" opacity="0.9"/>
    <line x1="14" y1="70" x2="98" y2="70" stroke="rgba(255,255,255,0.07)" stroke-width="0.5"/>
    <line x1="14" y1="80" x2="98" y2="80" stroke="rgba(255,255,255,0.07)" stroke-width="0.5"/>
    <line x1="52" y1="44" x2="52" y2="120" stroke="rgba(255,255,255,0.07)" stroke-width="0.5"/>
    <path d="M70 88 L79 104 L82 97 L90 107 L87 110 L78 100 L75 107 Z" fill="white" opacity="0.9" stroke="rgba(0,0,0,0.3)" stroke-width="0.5"/>
    <text x="92" y="50" font-size="12" fill="#f59e0b">✦</text>
  `,
  hire: `
    <text x="176" y="108" font-size="56" fill="#10b981" opacity="0.95">🤝</text>
    <text x="167" y="78" font-size="18" fill="#f59e0b">⭐</text>
    <text x="214" y="84" font-size="14" fill="#10b981">💎</text>
    <text x="164" y="122" font-size="12" fill="#f59e0b">✦</text>
    <text x="226" y="118" font-size="10" fill="#10b981">✦</text>
    <text x="238" y="96" font-size="10" fill="#f59e0b">★</text>
  `,
  portfolio: `
    <rect x="178" y="50" width="48" height="38" rx="5" fill="#1a1040" stroke="#3b82f6" stroke-width="1.5"/>
    <rect x="183" y="55" width="38" height="28" fill="#3b82f6" opacity="0.22"/>
    <rect x="184" y="56" width="20" height="14" rx="2" fill="#3b82f6" opacity="0.5"/>
    <rect x="188" y="94" width="44" height="32" rx="4" fill="#1a1040" stroke="#3b82f6" stroke-width="1.5"/>
    <rect x="192" y="98" width="36" height="24" fill="#3b82f6" opacity="0.22"/>
    <rect x="193" y="99" width="22" height="12" rx="2" fill="#3b82f6" opacity="0.5"/>
    <text x="218" y="50" font-size="16" fill="#f59e0b">⭐</text>
    <text x="176" y="92" font-size="11" fill="#3b82f6">✦</text>
    <text x="220" y="130" font-size="11" fill="#f59e0b">✦</text>
    <text x="226" y="48" font-size="24">👋</text>
  `,
  contact: `
    <rect x="196" y="48" width="38" height="66" rx="8" fill="#0d1224" stroke="#f472b6" stroke-width="2"/>
    <rect x="200" y="56" width="30" height="46" rx="3" fill="#060a14"/>
    <rect x="201" y="57" width="28" height="14" rx="2" fill="#2d0a20"/>
    <text x="204" y="67" font-family="monospace" font-size="5" fill="#f472b6">Calling...</text>
    <text x="202" y="77" font-family="monospace" font-size="5.5" fill="white">Muhammad</text>
    <text x="206" y="87" font-family="monospace" font-size="5.5" fill="white">Raza</text>
    <circle cx="215" cy="97" r="6" fill="#10b981"/>
    <text x="211" y="100" font-size="7">📞</text>
    <circle cx="244" cy="70" r="10" fill="none" stroke="#f472b6" stroke-width="1.5" opacity="0.7">
      <animate attributeName="r" values="10;18;10" dur="1.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.7;0;0.7" dur="1.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="244" cy="70" r="20" fill="none" stroke="#f472b6" stroke-width="1" opacity="0.35">
      <animate attributeName="r" values="20;30;20" dur="1.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.35;0;0.35" dur="1.5s" repeatCount="indefinite"/>
    </circle>
    <text x="220" y="46" font-size="18">📞</text>
  `,
}
