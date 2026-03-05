'use client'

import { useEffect } from 'react'
import { signOut } from '@/server/functions/auth'

export default function SignOutPage() {

    useEffect(() => {
        const doSignOut = async () => {
            await signOut()
        }
        doSignOut()
    }, [])

    return (
        <div className="flex items-center justify-center min-h-screen">
            <p>Signing out...</p>
        </div>
    )
}
