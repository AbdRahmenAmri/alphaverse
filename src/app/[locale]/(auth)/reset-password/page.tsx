'use client'

import { useTransition, useState } from 'react'
import { Link, useRouter } from '@/i18n/routing'
import { useSearchParams } from 'next/navigation'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthCard } from '@/components/auth/auth-card'
import { AuthForm } from '@/components/auth/auth-form'
import { AuthField } from '@/components/auth/auth-field'
import { resetPassword } from '@/server/functions/auth'
import { toast } from 'sonner'
import { CheckCircle2 } from 'lucide-react'

const resetPasswordSchema = z.object({
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Password must be at least 8 characters'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
})

export default function ResetPasswordPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const userId = searchParams.get('userId')
    const secret = searchParams.get('secret')

    const [isPending, startTransition] = useTransition()
    const [isSuccess, setIsSuccess] = useState(false)

    const form = useForm({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {
            password: '',
            confirmPassword: '',
        },
    })

    if (!userId || !secret) {
        return (
            <AuthCard title="Invalid Link" description="This password reset link is invalid or has expired.">
                <div className="text-center mt-4">
                    <Link href="/forgot-password" className="text-primary hover:underline">Request a new link</Link>
                </div>
            </AuthCard>
        )
    }

    const onSubmit = (data: z.infer<typeof resetPasswordSchema>) => {
        startTransition(async () => {
            try {
                await resetPassword({
                    userId,
                    secret,
                    password: data.password,
                    confirmPassword: data.confirmPassword
                })
                setIsSuccess(true)
                toast.success('Password reset successfully')
            } catch (error: any) {
                toast.error(error.message || 'Failed to reset password')
                form.setError('root', { message: error.message })
            }
        })
    }

    if (isSuccess) {
        return (
            <AuthCard
                title="Password reset"
                description="Your password has been reset successfully."
            >
                <div className="flex flex-col items-center justify-center p-6 space-y-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-500" />
                    </div>
                    <Link
                        href="/sign-in"
                        className="w-full bg-primary text-primary-foreground h-10 px-4 py-2 rounded-md flex items-center justify-center font-medium hover:bg-primary/90 transition-colors"
                    >
                        Sign in with new password
                    </Link>
                </div>
            </AuthCard>
        )
    }

    return (
        <AuthCard
            title="Reset password"
            description="Enter your new password below."
        >
            <AuthForm
                schema={resetPasswordSchema}
                defaultValues={{
                    password: '',
                    confirmPassword: '',
                }}
                onSubmit={onSubmit}
                submitText="Reset password"
                loadingText="Resetting..."
                isLoading={isPending}
                form={form}
            >
                {(form) => (
                    <>
                        <AuthField
                            control={form.control}
                            name="password"
                            label="New Password"
                            placeholder="Enter new password"
                            type="password"
                        />
                        <AuthField
                            control={form.control}
                            name="confirmPassword"
                            label="Confirm Password"
                            placeholder="Confirm new password"
                            type="password"
                        />
                    </>
                )}
            </AuthForm>
        </AuthCard>
    )
}
