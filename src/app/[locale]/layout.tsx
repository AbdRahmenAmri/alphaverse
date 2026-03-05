import type { Metadata } from 'next';
import { Inter, Instrument_Sans } from 'next/font/google';
import '../globals.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const instrumentSans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument-sans', weight: ['400', '500', '600', '700'] });

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;

    const titles: Record<string, string> = {
        en: 'AlphaVerse | Next-Gen Software Development Agency',
        fr: 'AlphaVerse | Agence de développement logiciel de nouvelle génération',
        ar: 'ألفا فيرس | وكالة تطوير برمجيات من الجيل القادم'
    };

    const descriptions: Record<string, string> = {
        en: 'AlphaVerse leads the future of software innovation. High-end engineering, stunning UI/UX, and smart solutions.',
        fr: 'AlphaVerse mène l\'avenir de l\'innovation logicielle. Ingénierie haut de gamme, UI/UX époustouflant et solutions intelligentes.',
        ar: 'ألفا فيرس تقود مستقبل الابتكار البرمجي. هندسة متطورة، واجهة مستخدم مذهلة، وحلول ذكية.'
    };

    return {
        title: titles[locale] || titles.en,
        description: descriptions[locale] || descriptions.en,
        keywords: ['software development', 'next-gen agency', 'alphaverse', 'startup scaling', 'premium UI/UX', 'AI innovation', 'custom software'],
        robots: 'index, follow',
        openGraph: {
            title: titles[locale] || titles.en,
            description: descriptions[locale] || descriptions.en,
            url: `https://alphaverse.com/${locale}`,
            siteName: 'AlphaVerse',
            images: [
                {
                    url: `/og/${locale}.png`,
                    width: 1200,
                    height: 630,
                    alt: `AlphaVerse ${locale.toUpperCase()} Preview`,
                },
            ],
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: titles[locale] || titles.en,
            description: descriptions[locale] || descriptions.en,
            images: [`/og/${locale}.png`],
        },
    };
}

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    if (!routing.locales.includes(locale as any)) {
        notFound();
    }

    setRequestLocale(locale);
    const messages = await getMessages();

    return (
        <html lang={locale} suppressHydrationWarning dir={locale === 'ar' ? 'rtl' : 'ltr'} className="overflow-x-hidden">
            <body className={`${inter.variable} ${instrumentSans.variable} font-sans antialiased overflow-x-hidden w-full relative`}>
                <NextIntlClientProvider messages={messages}>
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="dark"
                        enableSystem={false}
                        disableTransitionOnChange
                    >
                        {children}
                        <Toaster />
                    </ThemeProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
