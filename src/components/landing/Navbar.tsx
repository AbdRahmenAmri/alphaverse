'use client'

import { useState, useEffect, useRef } from 'react'
import { Link, usePathname, useRouter } from '@/i18n/routing'
import { motion, AnimatePresence } from 'motion/react'
import { Globe, MessageSquare, Menu, X, ChevronDown } from 'lucide-react'
import { useTranslations, useLocale } from 'next-intl'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLangOpen, setIsLangOpen] = useState(false)
  const t = useTranslations('Common.nav')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const langRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setIsLangOpen(false)
  }, [pathname])

  // Click outside to close language dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navLinks = [
    { label: t('whatWeDo'), href: '#what-we-do' },
    { label: t('results'), href: '#results' },
    { label: t('partners'), href: '#partners' },
  ]

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale })
    setIsLangOpen(false)
  }

  const scrollToSection = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'ar', label: 'العربية' }
  ]

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 py-4 lg:py-6"
    >
      <div className="max-w-7xl mx-auto px-6">
        <nav className={`mx-auto transition-all duration-500 ease-in-out flex items-center justify-between relative z-50
          ${isScrolled
            ? 'glass rounded-full px-6 py-2 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
            : 'bg-transparent px-2 py-4 border-transparent'
          }`}>

          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-blue-500/50 transition-all duration-500">
              <img src="/branding/logo.png" alt="Logo" className="w-full h-full object-cover scale-150 group-hover:scale-[1.65] transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-xl font-black text-white tracking-tighter hidden sm:block">AlphaVerse</span>
          </Link>

          {/* Nav Links - Desktop */}
          <div className="hidden md:flex items-center bg-white/5 backdrop-blur-md rounded-full px-1.5 py-1 border border-white/5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={scrollToSection(link.href)}
                className="px-4 py-2 text-sm font-bold text-slate-400 hover:text-white transition-all rounded-full hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action Section */}
          <div className="flex items-center gap-3">
            {/* Desktop Language Switcher */}
            <div className="hidden sm:block relative" ref={langRef}>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 glass rounded-full px-4 py-2 border border-white/5 hover:border-white/20 transition-all group"
              >
                <Globe className="w-4 h-4 text-blue-400" />
                <span className="text-[11px] font-black text-white uppercase tracking-[0.2em]">{locale}</span>
                <ChevronDown className={`w-3 h-3 text-slate-500 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full mt-3 right-0 glass rounded-2xl overflow-hidden py-2 border border-white/10 min-w-[140px] shadow-2xl backdrop-blur-2xl"
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => switchLocale(l.code)}
                        className={`w-full flex items-center justify-between px-5 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-white/5 transition-colors
                          ${locale === l.code ? 'text-blue-400' : 'text-slate-300'}`}
                      >
                        {l.label}
                        {locale === l.code && <div className="w-1 h-1 rounded-full bg-blue-400 shadow-[0_0_8px_#3b82f6]" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button
              onClick={scrollToSection('#contact')}
              className="rounded-full bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-widest px-6 h-10 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all hidden sm:flex"
            >
              <span className="hidden lg:inline">{t('contact')}</span>
              <MessageSquare className="w-4 h-4 lg:ml-2" />
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-white glass rounded-full border border-white/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <AnimatePresence mode="wait">
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-24 left-6 right-6 rounded-3xl p-8 md:hidden border border-white/10 shadow-3xl z-40 bg-black"
            >
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={scrollToSection(link.href)}
                    className="text-xl font-bold text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="h-px bg-white/10 my-2" />
                <div className="flex flex-col gap-4">
                  <span className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">Language</span>
                  <div className="grid grid-cols-3 gap-3">
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => switchLocale(l.code)}
                        className={`py-3 rounded-xl border transition-all text-[11px] font-black uppercase tracking-widest
                          ${locale === l.code
                            ? 'bg-blue-600/10 border-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                            : 'bg-white/5 border-white/5 text-slate-500'}`}
                      >
                        {l.code}
                      </button>
                    ))}
                  </div>
                </div>
                <Button
                  onClick={scrollToSection('#contact')}
                  className="w-full rounded-2xl bg-blue-600 h-14 font-black transition-all"
                >
                  {t('contact')}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
