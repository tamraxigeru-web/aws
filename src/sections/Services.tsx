import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
  delay: number
}

function ServiceCard({ icon, title, description, delay }: ServiceCardProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group flex flex-col rounded-lg border border-gray-200 bg-white p-6 transition-all hover:border-gold/30 hover:shadow-lg"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-navy/5 text-navy transition-colors group-hover:bg-gold/10 group-hover:text-gold">
        {icon}
      </div>
      <h3 className="mb-3 font-display text-base font-bold text-navy">{title}</h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-text-secondary">{description}</p>
      <a
        href="#"
        className="inline-flex items-center gap-1 text-sm font-semibold text-gold transition-colors hover:text-gold-dark"
      >
        詳細を見る
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 3l4 4-4 4" />
        </svg>
      </a>
    </motion.div>
  )
}

function SystemIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="14" cy="14" r="5" />
      <path d="M14 3v3M14 22v3M3 14h3M22 14h3" />
      <path d="M6.5 6.5l2 2M19.5 19.5l2 2M6.5 21.5l2-2M19.5 8.5l2-2" />
    </svg>
  )
}

function CloudIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 20a5 5 0 0 1-.7-9.9A7 7 0 0 1 20.3 8 6 6 0 0 1 21 20H7z" />
      <path d="M12 16l2-2 2 2" />
      <path d="M14 14v6" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3L4 7v6c0 5.5 4.3 10.6 10 12 5.7-1.4 10-6.5 10-12V7L14 3z" />
      <path d="M10 14l3 3 5-6" />
    </svg>
  )
}

function AutomationIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="9" height="7" rx="1" />
      <rect x="16" y="16" width="9" height="7" rx="1" />
      <path d="M12 8.5h4a2 2 0 0 1 2 2v5" />
      <path d="M16 19.5h-4a2 2 0 0 1-2-2v-5" />
      <path d="M16 13l2 2.5-2 2.5" />
      <path d="M12 15l-2-2.5 2-2.5" />
    </svg>
  )
}

function AIIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="14" cy="14" r="3" />
      <path d="M14 5v3M14 20v3" />
      <path d="M5 14h3M20 14h3" />
      <circle cx="14" cy="14" r="9" />
      <path d="M9 9l2 2M17 17l2 2M9 19l2-2M17 11l2-2" />
    </svg>
  )
}

const services = [
  {
    icon: <SystemIcon />,
    title: 'システム保守・改善',
    description: '安定稼働の維持と継続的な改善で、システムの信頼性とパフォーマンスを高めます。',
  },
  {
    icon: <CloudIcon />,
    title: 'クラウド移行・構築',
    description: '安全・最適なクラウド環境へ移行し、コスト削減と柔軟な運用を実現します。',
  },
  {
    icon: <ShieldIcon />,
    title: 'セキュリティ対策',
    description: '脅威から大切なデータを守るための多層的なセキュリティ対策を提供します。',
  },
  {
    icon: <AutomationIcon />,
    title: '業務効率化・自動化',
    description: '日々の業務を見直し、自動化・効率化で生産性向上と人手不足の解消を支援します。',
  },
  {
    icon: <AIIcon />,
    title: 'AI活用支援',
    description: 'AIの導入・活用をサポートし、ビジネスの可能性を広げる伴走支援を行います。',
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center lg:mb-16"
        >
          <p className="mb-2 font-accent text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            SERVICES
          </p>
          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl lg:text-4xl">
            サービス
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map((service, i) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
