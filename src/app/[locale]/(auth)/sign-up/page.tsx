'use client'

import { useTransition } from 'react'
import { Link } from '@/i18n/routing'
import { useSearchParams } from 'next/navigation'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthCard } from '@/components/auth/auth-card'
import { AuthForm } from '@/components/auth/auth-form'
import { AuthField } from '@/components/auth/auth-field'
import { signUp } from '@/server/functions/auth'
import { toast } from 'sonner'

const signUpSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
})

export default function SignUpPage() {
    const params = useSearchParams()
    const redirectUrl = params.get('redirect')

    const [isPending, startTransition] = useTransition()

    const form = useForm({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    })

    const onSubmit = (data: z.infer<typeof signUpSchema>) => {
        startTransition(async () => {
            try {
                await signUp({
                    email: data.email,
                    password: data.password,
                    redirect: redirectUrl || undefined
                })
            } catch (error: any) {
                if (!error.message?.includes('NEXT_REDIRECT') && !error.digest?.includes('NEXT_REDIRECT')) {
                    toast.error(error.message || 'Failed to sign up')
                    form.setError('root', { message: error.message || 'Failed to sign up' })
                }
            }
        })
    }

    return (
        <AuthCard
            title="Create an account"
            description="Enter your email below to create your account"
        >
            <AuthForm
                schema={signUpSchema}
                defaultValues={{
                    email: '',
                    password: '',
                }}
                onSubmit={onSubmit}
                submitText="Create account"
                loadingText="Creating account..."
                isLoading={isPending}
                form={form}
            >
                {(form) => (
                    <>
                        <AuthField
                            control={form.control}
                            name="email"
                            label="Email"
                            placeholder="john@doe.com"
                            type="email"
                        />
                        <AuthField
                            control={form.control}
                            name="password"
                            label="Password"
                            placeholder="Create a password"
                            type="password"
                        />
                    </>
                )}
            </AuthForm>

            <div className="text-center text-sm text-muted-foreground mt-4 space-x-1">
                <div className="inline-block">Already have an account? </div>
                <div className="inline-block">
                    <Link
                        href={redirectUrl ? `/sign-in?redirect=${redirectUrl}` : "/sign-in"}
                        className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                        Sign in
                    </Link>
                </div>
            </div>
        </AuthCard>
    )
}
