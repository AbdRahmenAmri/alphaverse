import { setRequestLocale } from 'next-intl/server';
import { Navbar, Footer } from '@/components/landing'
import { getTranslations } from 'next-intl/server'

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations('Privacy');

    return (
        <main className="min-h-screen bg-[#020617] text-white">
            <Navbar />
            <div className="max-w-4xl mx-auto px-6 pt-20 pb-20">
                <h1 className="text-5xl font-black mb-12 tracking-tight">{t('title')}</h1>
                <div className="prose prose-invert max-w-none space-y-12 text-slate-400 text-lg font-light">
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">{t('intro.title')}</h2>
                        <p>{t('intro.text')}</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">{t('collect.title')}</h2>
                        <p>{t('collect.text')}</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">{t('usage.title')}</h2>
                        <p>{t('usage.text')}</p>
                    </section>
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">{t('security.title')}</h2>
                        <p>{t('security.text')}</p>
                    </section>
                </div>
            </div>
            <Footer />
        </main>
    )
}
