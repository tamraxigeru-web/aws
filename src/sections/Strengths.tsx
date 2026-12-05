import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface StrengthItemProps {
  number: string
  icon: React.ReactNode
  title: string
  description: string
  delay: number
}

function StrengthItem({ number, icon, title, description, delay }: StrengthItemProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center text-center"
    >
      <div className="mb-4 text-navy">{icon}</div>
      <span className="mb-2 font-accent text-2xl font-bold text-gold">{number}</span>
      <h3 className="mb-3 font-display text-lg font-bold text-navy">{title}</h3>
      <p className="text-sm leading-relaxed text-text-secondary">{description}</p>
    </motion.div>
  )
}

function TargetIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="20" cy="20" r="8" />
      <circle cx="20" cy="20" r="14" />
      <path d="M20 6v4M20 30v4M6 20h4M30 20h4" />
      <circle cx="20" cy="20" r="2" fill="currentColor" />
    </svg>
  )
}

function SecurityIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 4L6 10v8c0 9 6 17.2 14 19 8-1.8 14-10 14-19v-8L20 4z" />
      <path d="M14 20l4 4 8-8" />
    </svg>
  )
}

function ProductivityIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 32V18" />
      <path d="M16 32V12" />
      <path d="M24 32V22" />
      <path d="M32 32V8" />
      <path d="M4 28l8-10 8 6 8-10 8-6" />
    </svg>
  )
}

function SupportIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="14" cy="16" r="5" />
      <circle cx="26" cy="16" r="5" />
      <path d="M6 32c0-4.4 3.6-8 8-8h2" />
      <path d="M24 24h2c4.4 0 8 3.6 8 8" />
      <path d="M17 20l3 3 3-3" />
    </svg>
  )
}

const strengths = [
  {
    number: '01',
    icon: <TargetIcon />,
    title: '中小企業に特化',
    description: '業種・規模に合わせた現実的で無理のないITソリューションを提案します。',
  },
  {
    number: '02',
    icon: <SecurityIcon />,
    title: 'セキュリティを最優先',
    description: '最新の脅威動向を踏まえ、堅牢な対策で大切な情報をしっかり守ります。',
  },
  {
    number: '03',
    icon: <ProductivityIcon />,
    title: '自動化で生産性向上',
    description: 'ムダな作業を減らし、未来の業務に集中できる環境づくりを支援します。',
  },
  {
    number: '04',
    icon: <SupportIcon />,
    title: '伴走するサポート体制',
    description: '導入して終わりではなく、長期的なパートナーとして成長を支え続けます。',
  },
]

export default function Strengths() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center lg:mb-16"
        >
          <p className="mb-2 font-accent text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            STRENGTHS
          </p>
          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl lg:text-4xl">
            私たちの強み
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {strengths.map((strength, i) => (
            <StrengthItem
              key={strength.number}
              number={strength.number}
              icon={strength.icon}
              title={strength.title}
              description={strength.description}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
