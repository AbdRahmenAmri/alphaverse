'use client'
import { Link } from '@/i18n/routing'
import { Linkedin, Mail, Phone, ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'

export function Footer() {
  const t = useTranslations('Footer')

  return (
    <footer className="bg-[#020617] text-white pt-24 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center border border-white/5 transition-all duration-500">
                <img src="/branding/logo.png" alt="Logo" className="w-full h-full object-cover scale-150 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent opacity-0 opacity-100 transition-opacity" />
              </div>
              <span className="text-2xl font-black tracking-tighter">AlphaVerse</span>
            </Link>
            <h2 className="text-4xl sm:text-5xl font-black mb-6 leading-tight max-w-md">
              {t('tagline')}
            </h2>
          </div>

          <div className="space-y-10" id="contact">
            <h3 className="text-blue-500 font-bold uppercase tracking-widest text-sm">{t('contact')}</h3>
            <div className="grid gap-6">
              <a href="https://www.linkedin.com/company/alphaversetn/" target="_blank" className="group flex items-center justify-between p-6 glass rounded-2xl border border-white/5 hover:border-white/20 transition-all">
                <div className="flex items-center gap-4">
                  <Linkedin className="w-6 h-6 text-blue-400" />
                  <span className="text-xl font-bold">{t('linkedin')}</span>
                </div>
                <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a href="tel:+1234567890" className="group flex items-center justify-between p-6 glass rounded-2xl border border-white/5 hover:border-white/20 transition-all">
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-green-400" />
                  <span className="text-xl font-bold" dir='ltr'>+216 51 543 503</span>
                </div>
                <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a href="mailto:hello@alphaverse.com" className="group flex items-center justify-between p-6 glass rounded-2xl border border-white/5 hover:border-white/20 transition-all">
                <div className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-purple-400" />
                  <span className="text-xl font-bold">contact@alphaverse.tn</span>
                </div>
                <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p className="text-center md:text-start">{t('rights')}</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors">{t('privacy')}</Link>
            <Link href="/terms" className="hover:text-white transition-colors">{t('terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
