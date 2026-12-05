import { motion } from 'framer-motion'
import heroImage from '@/assets/hero-hedgehog.png'

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3.5" width="18" height="13" rx="2" />
      <path d="M1 5.5l9 5.5 9-5.5" />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3l5 5-5 5" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-[600px] overflow-hidden bg-navy pt-20 lg:min-h-[78vh] lg:max-h-[860px]">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/60" />

      <div className="relative mx-auto flex max-w-[1280px] flex-col-reverse items-center px-6 py-12 lg:flex-row lg:items-center lg:gap-8 lg:px-10 lg:py-20">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10 flex-1 text-center lg:text-left"
        >
          <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
            テンは、
            <br />
            天から見守ってくれている。
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-300 sm:text-lg lg:mt-6">
            私たちは、あなたのビジネスを支えるIT環境を
            <br className="hidden sm:block" />
            守り、進化させ、未来へつなぎます。
          </p>
          <p className="mt-4 font-accent text-lg font-semibold tracking-wide text-gold sm:text-xl lg:mt-5">
            Protect. Modernize. Automate.
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-flex items-center gap-2.5 rounded-md bg-gold px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-colors hover:bg-gold-dark lg:mt-10"
          >
            <MailIcon />
            お問い合わせ
            <ChevronRight />
          </motion.a>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="relative mb-8 flex-1 lg:mb-0"
        >
          <img
            src={heroImage}
            alt="テンちゃん - Hedgehog Techのマスコット"
            width="600"
            height="600"
            fetchPriority="high"
            className="mx-auto w-full max-w-[400px] rounded-2xl object-cover lg:max-w-[520px]"
          />
        </motion.div>
      </div>
    </section>
  )
}
