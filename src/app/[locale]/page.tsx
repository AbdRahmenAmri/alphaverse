import { setRequestLocale } from 'next-intl/server';
import {
    Navbar,
    Hero,
    Services,
    Results,
    Partners,
    Footer,
} from '@/components/landing'

export default async function Index({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <main className="min-h-screen bg-[#020617] overflow-x-hidden">
            <Navbar />
            <Hero />
            <Services />
            <Results />
            <Partners />
            <Footer />
        </main>
    )
}
