'use client'

import { motion } from 'motion/react'
import { useTranslations, useLocale } from 'next-intl'

export function Partners() {
    const t = useTranslations('Partners')
    const locale = useLocale()
    const isRtl = locale === 'ar'

    const partners = [
        { name: 'AUTO PASSION' },
        { name: 'STANDARD EN LIGNE' },
        { name: 'HYUNDAI' },
        { name: 'ALB MOBILITY' },
        { name: 'TOP SERVICES' },
        { name: 'KIA' },
        { name: 'COLOR TELECOM' },
        { name: 'WeeFizz' },
        { name: 'AI TAILOR' }
    ]

    return (
        <section id="partners" className="py-16 bg-[#020617] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-8 text-center">
                <h2 className="text-slate-500 font-bold uppercase tracking-[0.3em] text-xs">
                    {t('title')}
                </h2>
            </div>

            <div className="relative flex overflow-x-hidden" dir="ltr">
                <div className={`py-8 flex whitespace-nowrap ${isRtl ? 'animate-marquee-rtl' : 'animate-marquee'}`}>
                    {[...partners, ...partners, ...partners, ...partners].map((partner, i) => (
                        <div key={i} className="mx-12 flex items-center gap-2 grayscale hover:grayscale-0 transition-all duration-500 opacity-40 hover:opacity-100 cursor-default">
                            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center font-black text-white text-[10px]">AV</div>
                            <span className="text-2xl font-bold text-white tracking-tighter">{partner.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
