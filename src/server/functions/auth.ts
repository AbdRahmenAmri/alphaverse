"use server"

import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createAdminClient, createSessionClient } from '../lib/appwrite'
import { AppwriteException, ID } from 'node-appwrite'
import { z } from 'zod'

const COOKIE_SECRET_NAME = 'appwrite-session-secret'
const COOKIE_ID_NAME = 'appwrite-session-id'

const mapError = (error: unknown) => {
  if (error instanceof AppwriteException) {
    return {
      message: error.message,
      status: error.code
    }
  }
  return {
    message: 'An unexpected error occurred',
    status: 500
  }
}

export async function getAppwriteSession() {
  const cookieStore = await cookies()
  const session = cookieStore.get(COOKIE_SECRET_NAME)
  return session ? session.value : null
}

const signUpInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  redirect: z.string().optional(),
})

export async function signUp(formData: z.infer<typeof signUpInSchema>) {
  const { email, password, redirect: redirectUrl } = formData
  const { account } = createAdminClient()

  try {
    await account.create(ID.unique(), email, password)
    const session = await account.createEmailPasswordSession(
      email,
      password,
    )

    const maxAge = session.expire ? Math.max(0, Math.floor((new Date(session.expire).getTime() - Date.now()) / 1000)) : 30 * 24 * 60 * 60

    const cookieStore = await cookies()
    cookieStore.set(COOKIE_SECRET_NAME, session.secret, {
      httpOnly: true, secure: true, sameSite: 'none', maxAge, path: '/'
    })
    cookieStore.set(COOKIE_ID_NAME, session.$id, {
      httpOnly: true, secure: true, sameSite: 'none', maxAge, path: '/'
    })

  } catch (error) {
    throw mapError(error)
  }

  if (redirectUrl) redirect(redirectUrl)
  else redirect('/')
}

export async function signIn(formData: z.infer<typeof signUpInSchema>) {
  const { email, password, redirect: redirectUrl } = formData
  const { account } = createAdminClient()

  try {
    const session = await account.createEmailPasswordSession(
      email,
      password,
    )

    const maxAge = session.expire ? Math.max(0, Math.floor((new Date(session.expire).getTime() - Date.now()) / 1000)) : 30 * 24 * 60 * 60

    const cookieStore = await cookies()
    cookieStore.set(COOKIE_SECRET_NAME, session.secret, {
      httpOnly: true, secure: true, sameSite: 'none', maxAge, path: '/'
    })
    cookieStore.set(COOKIE_ID_NAME, session.$id, {
      httpOnly: true, secure: true, sameSite: 'none', maxAge, path: '/'
    })

  } catch (error) {
    throw mapError(error)
  }

  if (redirectUrl) redirect(redirectUrl)
  else redirect('/')
}

export async function signOut() {
  try {
    const session = await getAppwriteSession()
    if (session) {
      const { account } = await createSessionClient(session)
      await account.deleteSession('current')
    }
  } catch (error) {
    console.error('Error deleting session:', error)
  } finally {
    const cookieStore = await cookies()
    cookieStore.delete(COOKIE_SECRET_NAME)
    cookieStore.delete(COOKIE_ID_NAME)
  }
  redirect('/')
}

export async function getCurrentUser() {
  const session = await getAppwriteSession()
  if (!session) return null

  try {
    const { account } = await createSessionClient(session)
    const currentUser = await account.get()
    return currentUser
  } catch (error: any) {
    if (error?.code === 401) {
      const cookieStore = await cookies()
      cookieStore.delete(COOKIE_SECRET_NAME)
      cookieStore.delete(COOKIE_ID_NAME)
    }
    return null
  }
}

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

export async function forgotPassword(formData: z.infer<typeof forgotPasswordSchema>) {
  const { email } = formData
  const { account } = createAdminClient()

  try {
    const headersList = await headers()
    const origin = headersList.get('origin')
    if (!origin) {
      throw new Error('Missing origin header')
    }
    const resetUrl = `${origin}/reset-password`

    await account.createRecovery(email, resetUrl)
    return { success: true, message: 'Password recovery email sent successfully' }
  } catch (error) {
    throw mapError(error)
  }
}

const resetPasswordSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  secret: z.string().min(1, 'Secret is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Password must be at least 8 characters'),
})

export async function resetPassword(formData: z.infer<typeof resetPasswordSchema>) {
  const { userId, secret, password, confirmPassword } = formData

  if (password !== confirmPassword) {
    throw { message: 'Passwords do not match', status: 400 }
  }

  try {
    const { account } = createAdminClient()
    await account.updateRecovery(
      userId,
      secret,
      password
    )
    return { success: true, message: 'Password reset successfully' }
  } catch (error) {
    throw mapError(error)
  }
}
