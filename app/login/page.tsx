'use client'

import Link from 'next/link'
import { useState, Suspense } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

interface LoginFormData {
  email: string
  password: string
}

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const from = searchParams.get('from') ?? '/dashboard'

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>()

  async function onSubmit(data: LoginFormData) {
    setLoading(true)
    setError('')

    const result = await signIn('credentials', {
      email: data.email.toLowerCase().trim(),
      password: data.password,
      redirect: false,
    })

    setLoading(false)

    if (result?.error) {
      setError('Incorrect email or password. Please try again.')
      return
    }

    router.push(from)
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <Link href="/" className="font-display text-3xl tracking-[0.18em] uppercase text-obsidian">
            ANK
          </Link>
        </div>

        <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-3 text-center">
          Member Sign In
        </p>
        <h1 className="font-display text-display-md text-obsidian mb-2 text-center">Welcome back</h1>
        <p className="text-sm text-warm-gray mb-8 text-center">
          Not a member?{' '}
          <Link href="/join" className="text-obsidian underline underline-offset-2 hover:text-gold transition-colors">
            Join free
          </Link>
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email Address"
            id="email"
            type="email"
            placeholder="you@example.com"
            {...register('email', { required: 'Please enter your email' })}
            error={errors.email?.message}
          />
          <Input
            label="Password"
            id="password"
            type="password"
            placeholder="Your password"
            {...register('password', { required: 'Please enter your password' })}
            error={errors.password?.message}
          />

          {error && (
            <p className="text-sm text-red-500 bg-red-50 border border-red-200 px-4 py-3">{error}</p>
          )}

          <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
            {loading ? 'Signing in…' : 'Sign In'}
          </Button>
        </form>

        {/* Demo credentials */}
        <div className="mt-8 p-4 bg-cream-200 border border-border-warm text-xs text-warm-gray">
          <p className="font-medium text-obsidian mb-2">Demo credentials:</p>
          <p>Member: member@example.com / member123</p>
          <p>Editor: style@ank.com / editor123</p>
          <p>Admin: editor@ank.com / admin123</p>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
