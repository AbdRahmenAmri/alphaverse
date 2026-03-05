"use client"

import { createContext, useContext, useEffect, useState } from 'react'
import { Models } from 'node-appwrite'
import { signOut as signOutAction } from '@/server/functions/auth'

type User = any // Using 'any' to avoid type issues if Models is not exported or complex. But user uses node-appwrite Models.User

const UserContext = createContext<{
    currentUser: User
    signOut: () => Promise<void>
} | undefined>(undefined)

export function UserProvider({
    children,
    initialUser
}: {
    children: React.ReactNode,
    initialUser: User
}) {
    const [currentUser, setCurrentUser] = useState<User>(initialUser)

    useEffect(() => {
        setCurrentUser(initialUser)
    }, [initialUser])

    const signOut = async () => {
        await signOutAction()
        setCurrentUser(null)
    }

    return (
        <UserContext.Provider value={{ currentUser, signOut }}>
            {children}
        </UserContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(UserContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within a UserProvider')
    }
    return context
}
