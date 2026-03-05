import { setRequestLocale } from 'next-intl/server';
import {
    Navbar,
    Hero,
    Services,
    Portfolio,
    Team,
    Testimonials,
    Blog,
    Contact,
    Footer,
} from '@/components/landing'

export default async function Index({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <main className="min-h-screen bg-white dark:bg-background">
            <Navbar />
            <Hero />
            <Services />
            <Portfolio />
            <Team />
            <Testimonials />
            <Blog />
            <Contact />
            <Footer />
        </main>
    )
}
