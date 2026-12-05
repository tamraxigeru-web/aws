import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'ホーム', href: '#' },
  { label: 'サービス', href: '#services' },
  { label: '実績', href: '#' },
  { label: '会社情報', href: '#about' },
  { label: 'ブログ', href: '#' },
]

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="16" height="12" rx="2" />
      <path d="M1 5l8 5 8-5" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  )
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4 lg:px-10">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <HedgehogLogo />
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold tracking-tight text-navy">
              Hedgehog Tech
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative text-sm font-medium text-navy transition-colors hover:text-gold after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-gold-dark hover:shadow-lg"
          >
            <MailIcon />
            お問い合わせ
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center text-navy lg:hidden"
          aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-gray-200 bg-white lg:hidden"
          >
            <nav className="flex flex-col px-6 py-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="border-b border-gray-100 py-4 text-base font-medium text-navy transition-colors hover:text-gold"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 text-base font-semibold text-white transition-all hover:bg-gold-dark"
              >
                <MailIcon />
                お問い合わせ
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function HedgehogLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      {/* Hedgehog body */}
      <circle cx="18" cy="20" r="12" fill="#0D2F57" />
      {/* Quills */}
      <path d="M8 14 L6 8 L10 12Z" fill="#D4A853" />
      <path d="M12 10 L10 4 L14 9Z" fill="#D4A853" />
      <path d="M16 8 L15 2 L18 7Z" fill="#D4A853" />
      <path d="M20 8 L21 2 L22 7Z" fill="#D4A853" />
      <path d="M24 10 L26 4 L26 9Z" fill="#D4A853" />
      <path d="M28 14 L30 8 L28 12Z" fill="#D4A853" />
      {/* Face */}
      <ellipse cx="18" cy="22" rx="8" ry="7" fill="#F5E6D0" />
      {/* Eyes */}
      <circle cx="15" cy="20" r="1.5" fill="#0D2F57" />
      <circle cx="21" cy="20" r="1.5" fill="#0D2F57" />
      {/* Nose */}
      <ellipse cx="18" cy="23" rx="1.8" ry="1.2" fill="#0D2F57" />
      {/* Eye highlights */}
      <circle cx="15.5" cy="19.5" r="0.5" fill="white" />
      <circle cx="21.5" cy="19.5" r="0.5" fill="white" />
    </svg>
  )
}
