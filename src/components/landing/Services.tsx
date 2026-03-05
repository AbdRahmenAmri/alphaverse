'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Cpu, Layout, Activity } from 'lucide-react'
import { useTranslations } from 'next-intl'

export function Services() {
  const t = useTranslations('WhatWeDo')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const services = [
    {
      icon: Cpu,
      title: t('services.0.title'),
      description: t('services.0.description'),
      gradient: 'from-blue-500/20 to-cyan-500/20',
      iconColor: 'text-blue-400',
    },
    {
      icon: Layout,
      title: t('services.1.title'),
      description: t('services.1.description'),
      gradient: 'from-purple-500/20 to-fuchsia-500/20',
      iconColor: 'text-purple-400',
    },
    {
      icon: Activity,
      title: t('services.2.title'),
      description: t('services.2.description'),
      gradient: 'from-amber-500/20 to-orange-500/20',
      iconColor: 'text-amber-400',
    },
  ]

  return (
    <section
      id="what-we-do"
      className="pt-12 pb-32 bg-[#020617] relative overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 inset-e-0 w-1/2 h-full bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 inset-s-0 w-1/2 h-full bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-blue-500 font-bold tracking-[0.2em] uppercase text-sm"
          >
            {t('subtitle')}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl font-black text-white mt-4 tracking-tight"
          >
            {t('title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="mt-6 text-xl text-slate-400 font-light"
          >
            {t('description')}
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative h-full glass rounded-[2rem] p-10 border border-white/5 hover:border-white/20 transition-all duration-300">
                  <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className={`w-8 h-8 ${service.iconColor}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 tracking-tight text-start">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed font-light text-lg text-start">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
