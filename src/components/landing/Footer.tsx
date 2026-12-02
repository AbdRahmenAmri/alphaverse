import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'

export function Footer() {
  const footer = useTranslations('Footer')
  return <div className="studio"><footer className="wrap studio-foot"><span>© AlphaVerse</span><a href="https://www.linkedin.com/company/alphaversetn/">LinkedIn</a><Link href="/privacy">{footer('privacy')}</Link><Link href="/terms">{footer('terms')}</Link></footer></div>
}
