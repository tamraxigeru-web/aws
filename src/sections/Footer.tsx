function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
      <path d="M18 10a8 8 0 1 0-9.25 7.9v-5.59H6.74V10h2.01V8.16c0-1.99 1.18-3.08 2.99-3.08.87 0 1.78.15 1.78.15v1.95h-1c-.99 0-1.3.61-1.3 1.24V10h2.2l-.35 2.31h-1.85v5.59A8 8 0 0 0 18 10z" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
      <path d="M15.27 3h2.51l-5.48 6.26L18.5 17h-5.05l-3.96-5.17L5.12 17H2.6l5.86-6.7L2.25 3h5.18l3.58 4.73L15.27 3zm-.88 12.58h1.39L6.73 4.43H5.24l9.15 11.15z" />
    </svg>
  )
}

function RSSIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
      <circle cx="5" cy="15" r="1.5" />
      <path d="M3 9a8 8 0 0 1 8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 4a13 13 0 0 1 13 13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function HedgehogPaw() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" opacity="0.7">
      <circle cx="5" cy="3" r="1.5" />
      <circle cx="11" cy="3" r="1.5" />
      <circle cx="3" cy="7" r="1.5" />
      <circle cx="13" cy="7" r="1.5" />
      <ellipse cx="8" cy="10" rx="4" ry="3.5" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Company Info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <FooterLogo />
              <div>
                <p className="font-display text-lg font-bold">Hedgehog Tech</p>
              </div>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-gray-300">
              中小企業・個人事業主の頼れるITパートナーとして、
              安全で最適なIT環境を提供し、ビジネスの成長を
              支え続けます。
            </p>
            <div className="flex items-center gap-3 text-gray-400">
              <a href="#" className="transition-colors hover:text-gold" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="#" className="transition-colors hover:text-gold" aria-label="X (Twitter)">
                <XIcon />
              </a>
              <a href="#" className="transition-colors hover:text-gold" aria-label="RSS">
                <RSSIcon />
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-gray-300">
              メニュー
            </h4>
            <ul className="space-y-2.5">
              {['ホーム', 'サービス', '実績', '会社情報', 'ブログ', 'お問い合わせ'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 transition-colors hover:text-gold">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-gray-300">
              サービス
            </h4>
            <ul className="space-y-2.5">
              {[
                'システム保守・改善',
                'クラウド移行・構築',
                'セキュリティ対策',
                '業務効率化・自動化',
                'AI活用支援',
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 transition-colors hover:text-gold">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-gray-300">
              会社情報
            </h4>
            <div className="mb-4 space-y-2 text-sm text-gray-400">
              <p>Hedgehog Tech株式会社</p>
              <p>〒100-0001 東京都千代田区千代田1-1-1</p>
              <p>パレスサイドビル 10F</p>
              <p>TEL: 03-1234-5678</p>
              <p>平日 9:00〜18:00</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500">
              <a href="#" className="transition-colors hover:text-gold">プライバシーポリシー</a>
              <a href="#" className="transition-colors hover:text-gold">特定商取引法に基づく表記</a>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated to Ten */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-6 py-6 text-center lg:px-10">
          <div className="mb-2 flex items-center justify-center gap-2">
            <HedgehogPaw />
            <p className="font-accent text-sm italic text-gold">Dedicated to Ten.</p>
            <HedgehogPaw />
          </div>
          <p className="text-xs text-gray-500">テンへの感謝を込めて。</p>
          <p className="mt-4 text-xs text-gray-500">
            &copy; 2024 Hedgehog Tech. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="20" r="12" fill="#D4A853" />
      <path d="M8 14 L6 8 L10 12Z" fill="#F5E6D0" />
      <path d="M12 10 L10 4 L14 9Z" fill="#F5E6D0" />
      <path d="M16 8 L15 2 L18 7Z" fill="#F5E6D0" />
      <path d="M20 8 L21 2 L22 7Z" fill="#F5E6D0" />
      <path d="M24 10 L26 4 L26 9Z" fill="#F5E6D0" />
      <path d="M28 14 L30 8 L28 12Z" fill="#F5E6D0" />
      <ellipse cx="18" cy="22" rx="8" ry="7" fill="#F5E6D0" />
      <circle cx="15" cy="20" r="1.5" fill="#0D2F57" />
      <circle cx="21" cy="20" r="1.5" fill="#0D2F57" />
      <ellipse cx="18" cy="23" rx="1.8" ry="1.2" fill="#0D2F57" />
      <circle cx="15.5" cy="19.5" r="0.5" fill="white" />
      <circle cx="21.5" cy="19.5" r="0.5" fill="white" />
    </svg>
  )
}
