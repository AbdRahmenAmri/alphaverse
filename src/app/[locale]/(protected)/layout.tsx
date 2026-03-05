import { redirect } from '@/i18n/routing'
import { getAppwriteSession } from '@/server/functions/auth'

export default async function ProtectedLayout({
    children,
    params
}: {
    children: React.ReactNode,
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params;
    const session = await getAppwriteSession()
    if (!session) {
        redirect({ href: '/sign-in', locale })
    }

    return <>{children}</>
}
