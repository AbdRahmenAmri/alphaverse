'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { motion } from 'motion/react';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
    const t = useTranslations('NotFound');

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 text-center max-w-2xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-[120px] md:text-[200px] font-bold leading-none bg-gradient-to-b from-white to-white/20 bg-clip-text text-transparent select-none">
                        404
                    </h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        <h2 className="text-2xl md:text-4xl font-semibold text-white mt-4 mb-6">
                            {t('title')}
                        </h2>
                        <p className="text-zinc-400 text-lg md:text-xl mb-12 max-w-md mx-auto">
                            {t('description')}
                        </p>
                    </motion.div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button asChild variant="default" size="lg" className="h-12 px-8 rounded-full bg-white text-black hover:bg-zinc-200 transition-all font-medium">
                            <Link href="/">
                                <Home className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" />
                                {t('backHome')}
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Subtle floating particles or grid could go here */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
    );
}
