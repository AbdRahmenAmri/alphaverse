'use client';

import { Inter, Instrument_Sans } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const instrumentSans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument-sans', weight: ['400', '500', '600', '700'] });

export default function NotFound() {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${instrumentSans.variable} font-sans antialiased bg-black text-white flex flex-col items-center justify-center min-h-screen text-center px-4`}>
                <h1 className="text-8xl font-bold bg-gradient-to-b from-white to-white/20 bg-clip-text text-transparent">404</h1>
                <h2 className="text-2xl mt-4 mb-8">Page Not Found</h2>
                <a
                    href="/en"
                    className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-all"
                >
                    Back to Home
                </a>
            </body>
        </html>
    );
}
