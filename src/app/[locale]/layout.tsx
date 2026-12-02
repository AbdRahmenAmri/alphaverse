import type { Metadata } from 'next';
import { inter, instrumentSans } from '@/app/fonts';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { ThemeProvider } from '@/components/theme-provider';


export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;

    const titles: Record<string, string> = {
        en: 'AlphaVerse | Software for your business',
        fr: 'AlphaVerse | Des logiciels pour votre entreprise',
        ar: 'ألفا فيرس | برمجيات لأعمالك'
    };
    const t = await getTranslations({ locale, namespace: 'Studio' });
    const description = t('intro');

    return {
        metadataBase: new URL('https://alphaverse.tn'),
        title: titles[locale] || titles.en,
        description,
        robots: 'index, follow',
        openGraph: {
            title: titles[locale] || titles.en,
            description,
            url: `https://alphaverse.tn/${locale}`,
            siteName: 'AlphaVerse',
            images: [
                {
                    url: `/og/studio-${locale}.png`,
                    width: 1200,
                    height: 630,
                    alt: `AlphaVerse — ${t('kicker')}`,
                },
            ],
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: titles[locale] || titles.en,
            description,
            images: [`/og/studio-${locale}.png`],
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
                    </ThemeProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
