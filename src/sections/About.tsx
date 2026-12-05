import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import aboutImage from '@/assets/about-hedgehog.png'

function BuildingIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="#C8CED6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Main building */}
      <rect x="20" y="25" width="20" height="35" />
      <rect x="24" y="30" width="5" height="5" />
      <rect x="31" y="30" width="5" height="5" />
      <rect x="24" y="38" width="5" height="5" />
      <rect x="31" y="38" width="5" height="5" />
      <rect x="24" y="46" width="5" height="5" />
      <rect x="31" y="46" width="5" height="5" />
      <rect x="27" y="53" width="6" height="7" />
      {/* House */}
      <rect x="45" y="40" width="15" height="20" />
      <path d="M43 40l9.5-8 9.5 8" />
      <rect x="49" y="46" width="4" height="4" />
      <rect x="49" y="53" width="4" height="7" />
      {/* Tree */}
      <line x1="68" y1="60" x2="68" y2="48" />
      <circle cx="68" cy="44" r="6" />
    </svg>
  )
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div
          ref={ref}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src={aboutImage}
              alt="テンちゃん - かわいいハリネズミ"
              width="600"
              height="600"
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <p className="mb-2 font-accent text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              ABOUT US
            </p>
            <h2 className="mb-6 font-display text-2xl font-bold text-navy sm:text-3xl lg:text-4xl">
              会社について
            </h2>
            <p className="mb-6 text-base leading-relaxed text-text-secondary lg:text-lg">
              Hedgehog Techは、中小企業・個人事業主の皆さまに寄り添うITパートナーです。
              クリニック・サロン・小規模オフィスなど、限られたリソースの中でも安心して使えるIT環境を、戦略から運用まで一貫してサポートします。
              「守る」「進化させる」「自動化する」の3つの価値で、お客様のビジネスの成長に貢献します。
            </p>

            <div className="flex justify-end">
              <BuildingIcon />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
