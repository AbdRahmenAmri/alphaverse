'use client'

import { motion } from 'motion/react'
import { ArrowRight, Sparkles, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTranslations } from 'next-intl'
import { ThreeScene } from './ThreeScene'

export function Hero() {
  const t = useTranslations('Hero')

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-[#020617] text-white">
      {/* Dynamic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Orbs - Simplified for mobile */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-purple-600/20 rounded-full blur-[80px] md:blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-40 -right-20 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-blue-600/10 rounded-full blur-[100px] md:blur-[140px]"
        />

        {/* Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] md:opacity-[0.05] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-4 w-full grid lg:grid-cols-2 gap-12 items-center text-center lg:text-start">
        <div className="flex flex-col items-center lg:items-start">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "backOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-10 group cursor-default"
          >
            <div className="p-1 rounded-full bg-blue-500/20 text-blue-400 group-hover:rotate-12 transition-transform duration-500">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-slate-300 tracking-wider uppercase">
              {t('badge')}
            </span>
          </motion.div>

          {/* Main Title - Multi-line with Gradient */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95]"
          >
            {t('title')}{' '}
            <span className="bg-gradient-to-br from-blue-400 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              {t('titleAccent')}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-10 text-xl sm:text-2xl text-slate-400 leading-relaxed font-light"
          >
            {t('description')}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-14 flex flex-col sm:flex-row gap-6 items-center"
          >
            <Button
              size="lg"
              className="h-16 px-10 rounded-full bg-white text-slate-900 hover:bg-slate-100 text-lg font-bold transition-all duration-300 hover:scale-[1.03] active:scale-95 group shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              onClick={() => scrollToSection('#what-we-do')}
            >
              {t('cta')}
              <ArrowRight className="w-6 h-6 ms-2 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
            </Button>

            <button
              className="group flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
              onClick={() => scrollToSection('#partners')}
            >
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:border-white/20 transition-all">
                <Globe className="w-5 h-5" />
              </div>
              <span className="font-semibold text-lg">{t('trustedGlobally')}</span>
            </button>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-12 lg:gap-16"
          >
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center lg:items-start text-center lg:text-start">
                <span className="text-4xl font-bold bg-white bg-clip-text text-transparent opacity-90">
                  {t(`stats.${i}.value`)}
                </span>
                <span className="text-sm text-slate-500 uppercase tracking-widest mt-2">
                  {t(`stats.${i}.label`)}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* 3D Scene Section - Conditional render for performance */}
        <div className="relative h-[500px] lg:h-[700px] w-full hidden lg:block">
          <ThreeScene />
        </div>
      </div>

      {/* Scroll Background Decoration */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#020617] to-transparent z-20" />
    </section>
  )
}
