import type { Metadata } from 'next';
import { Inter, Instrument_Sans } from 'next/font/google';
import '../globals.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { getCurrentUser } from '@/server/functions/auth';
import { UserProvider } from '@/components/user-provider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const instrumentSans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument-sans', weight: ['400', '500', '600', '700'] });

export const metadata: Metadata = {
    title: 'AlphaVerse',
    description: 'Premium Software Development Agency',
};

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
    const currentUser = await getCurrentUser();

    return (
        <html lang={locale} suppressHydrationWarning dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <body className={`${inter.variable} ${instrumentSans.variable} font-sans antialiased`}>
                <NextIntlClientProvider messages={messages}>
                    <UserProvider initialUser={currentUser}>
                        <ThemeProvider
                            attribute="class"
                            defaultTheme="light"
                            enableSystem={false}
                            disableTransitionOnChange
                        >
                            {children}
                            <Toaster />
                        </ThemeProvider>
                    </UserProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
