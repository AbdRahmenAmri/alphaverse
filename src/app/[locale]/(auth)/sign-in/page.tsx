'use client'

import { useTransition } from 'react'
import { Link } from '@/i18n/routing'
import { useRouter } from '@/i18n/routing'
import { useSearchParams } from 'next/navigation'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthCard } from '@/components/auth/auth-card'
import { AuthForm } from '@/components/auth/auth-form'
import { AuthField } from '@/components/auth/auth-field'
import { signIn } from '@/server/functions/auth'
import { toast } from 'sonner'

const signInSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(1, 'Password is required'),
})

export default function SignInPage() {
    const params = useSearchParams()
    const redirectUrl = params.get('redirect')

    const [isPending, startTransition] = useTransition()

    const form = useForm({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    })

    const onSubmit = (data: z.infer<typeof signInSchema>) => {
        startTransition(async () => {
            try {
                await signIn({
                    email: data.email,
                    password: data.password,
                    redirect: redirectUrl || undefined
                })
            } catch (error: any) {
                if (!error.message?.includes('NEXT_REDIRECT') && !error.digest?.includes('NEXT_REDIRECT')) {
                    console.error('Sign in error:', error)
                    toast.error(error.message || 'Failed to sign in')
                    form.setError('root', { message: error.message || 'Failed to sign in' })
                }
            }
        })
    }

    return (
        <AuthCard
            title="Sign in"
            description="Enter your email and password to access your account"
        >
            <AuthForm
                schema={signInSchema}
                defaultValues={{
                    email: '',
                    password: '',
                }}
                onSubmit={onSubmit}
                submitText="Sign in"
                loadingText="Signing in..."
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

                        <div className="space-y-2">
                            <AuthField
                                control={form.control}
                                name="password"
                                label="Password"
                                placeholder="Enter your password"
                                type="password"
                            />
                            <div className="text-right">
                                <Link
                                    href="/forgot-password"
                                    className="text-xs md:text-sm text-muted-foreground hover:text-primary underline-offset-4 hover:underline"
                                >
                                    Forgot password?
                                </Link>
                            </div>
                        </div>
                    </>
                )}
            </AuthForm>

            <div className="text-center text-sm text-muted-foreground mt-4 space-x-1">
                <div className="inline-block">Don't have an account? </div>
                <div className="inline-block">
                    <Link
                        href={redirectUrl ? `/sign-up?redirect=${redirectUrl}` : "/sign-up"}
                        className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                        Sign up
                    </Link>
                </div>
            </div>
        </AuthCard>
    )
}
