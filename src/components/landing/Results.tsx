'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { TrendingUp, BarChart3, Binary } from 'lucide-react'
import { useTranslations, useLocale } from 'next-intl'

export function Results() {
    const t = useTranslations('Results')
    const locale = useLocale()
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    const items = [
        { icon: TrendingUp, color: 'text-green-400' },
        { icon: BarChart3, color: 'text-blue-400' },
        { icon: Binary, color: 'text-purple-400' },
    ]

    return (
        <section id="results" className="py-24 bg-[#020617] border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: locale === 'ar' ? 50 : -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-blue-500 font-bold tracking-[0.2em] uppercase text-sm">
                            {t('subtitle')}
                        </span>
                        <h2 className="text-5xl sm:text-6xl font-black text-white mt-4 tracking-tight leading-[1.1] text-start">
                            {t('title').split(' ').map((word, i) => (
                                <span key={i}>
                                    {word === 'Promise' || word === 'نعد' || word === 'Promettons' ? (
                                        <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">{word} </span>
                                    ) : (
                                        word + ' '
                                    )}
                                </span>
                            ))}
                        </h2>
                        <div className="mt-12 space-y-8">
                            {[0, 1, 2].map((i) => {
                                const Icon = items[i].icon
                                return (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-xl glass border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <Icon className={`w-6 h-6 ${items[i].color}`} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-2 text-start">{t(`items.${i}.title`)}</h3>
                                            <p className="text-slate-400 font-light leading-relaxed text-start">{t(`items.${i}.description`)}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="aspect-square glass rounded-[3rem] p-8 border border-white/10 flex items-center justify-center overflow-hidden">
                            {/* Abstract Result Visualization */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent blur-3xl opacity-50" />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                                className="absolute w-[120%] h-[120%] opacity-10 filter blur-[1px]"
                            >
                                <img src="/branding/icons.png" alt="Service Icons" className="w-full h-full object-contain" />
                            </motion.div>
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="w-64 h-64 border-2 border-white/5 rounded-full relative"
                            >
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_20px_#3b82f6]" />
                            </motion.div>
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                className="absolute w-48 h-48 border border-white/10 rounded-full"
                            >
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_20px_#a855f7]" />
                            </motion.div>
                            <div className="relative z-10 text-center">
                                <span className="text-5xl md:text-7xl font-black text-white block mb-2">300%</span>
                                <span className="text-slate-500 uppercase tracking-widest text-[10px] md:text-sm font-bold">{t('growthOptimized')}</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
