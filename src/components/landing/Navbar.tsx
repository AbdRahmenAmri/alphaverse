'use client'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Link, routing, usePathname } from '@/i18n/routing'

const languages = { en: 'English', fr: 'Français', ar: 'العربية' }

export function Navbar() {
  const locale = useLocale()
  const pathname = usePathname()
  const t = useTranslations('Studio')
  return <div className="studio"><header className="studio-head wrap">
      <Link href="/" className="wordmark"><Image src="/branding/logo.png" width={60} height={60} alt="" />AlphaVerse</Link>
      <nav><Link href={{ pathname: "/", hash: "services" }}>{t('services')}</Link><Link href={{ pathname: "/", hash: "questions" }}>{t('questions')}</Link></nav>
      <div className="head-actions"><details className="langs"><summary aria-label={t('language')}>{locale.toUpperCase()} ▾</summary><div>{routing.locales.map(code => <Link key={code} href={pathname} locale={code} lang={code} aria-current={code === locale ? 'page' : undefined}>{languages[code]}</Link>)}</div></details>
      <Link className="pill dark" href={{ pathname: "/", hash: "contact" }}>{t('contact')}</Link></div>
    </header></div>
}
