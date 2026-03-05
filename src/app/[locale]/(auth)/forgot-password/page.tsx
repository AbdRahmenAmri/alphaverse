'use client'

import { useTransition, useState } from 'react'
import { Link } from '@/i18n/routing'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthCard } from '@/components/auth/auth-card'
import { AuthForm } from '@/components/auth/auth-form'
import { AuthField } from '@/components/auth/auth-field'
import { forgotPassword } from '@/server/functions/auth'
import { toast } from 'sonner'
import { CheckCircle2 } from 'lucide-react'

const forgotPasswordSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
})

export default function ForgotPasswordPage() {
    const [isPending, startTransition] = useTransition()
    const [isSuccess, setIsSuccess] = useState(false)

    const form = useForm({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: '',
        },
    })

    const onSubmit = (data: z.infer<typeof forgotPasswordSchema>) => {
        startTransition(async () => {
            try {
                await forgotPassword(data)
                setIsSuccess(true)
                toast.success('Password recovery email sent')
            } catch (error: any) {
                toast.error(error.message || 'Failed to send recovery email')
                form.setError('root', { message: error.message })
            }
        })
    }

    if (isSuccess) {
        return (
            <AuthCard
                title="Check your email"
                description="We have sent a password recovery link to your email."
            >
                <div className="flex flex-col items-center justify-center p-6 space-y-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-500" />
                    </div>
                    <p className="text-center text-sm text-muted-foreground">
                        Click the link in the email to reset your password.
                    </p>
                    <Link
                        href="/sign-in"
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        Back to sign in
                    </Link>
                </div>
            </AuthCard>
        )
    }

    return (
        <AuthCard
            title="Forgot password?"
            description="Enter your email address and we'll send you a link to reset your password."
        >
            <AuthForm
                schema={forgotPasswordSchema}
                defaultValues={{
                    email: '',
                }}
                onSubmit={onSubmit}
                submitText="Send recovery link"
                loadingText="Sending..."
                isLoading={isPending}
                form={form}
            >
                {(form) => (
                    <AuthField
                        control={form.control}
                        name="email"
                        label="Email"
                        placeholder="john@doe.com"
                        type="email"
                    />
                )}
            </AuthForm>

            <div className="text-center text-sm text-muted-foreground mt-4">
                <Link
                    href="/sign-in"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                >
                    Back to sign in
                </Link>
            </div>
        </AuthCard>
    )
}
