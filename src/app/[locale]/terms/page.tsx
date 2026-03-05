import { setRequestLocale } from 'next-intl/server';
import { Navbar, Footer } from '@/components/landing'
import { getTranslations } from 'next-intl/server'

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations('Terms');

    return (
        <main className="min-h-screen bg-[#020617] text-white">
            <Navbar />
            <div className="max-w-4xl mx-auto px-6 pt-40 pb-20">
                <h1 className="text-5xl font-black mb-12 tracking-tight">{t('title')}</h1>
                <div className="prose prose-invert max-w-none space-y-12 text-slate-400 text-lg font-light">
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">{t('acceptance.title')}</h2>
                        <p>{t('acceptance.text')}</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">{t('ip.title')}</h2>
                        <p>{t('ip.text')}</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">{t('disclaimer.title')}</h2>
                        <p>{t('disclaimer.text')}</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">{t('liability.title')}</h2>
                        <p>{t('liability.text')}</p>
                    </section>
                </div>
            </div>
            <Footer />
        </main>
    )
}
