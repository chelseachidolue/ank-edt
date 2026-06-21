'use client'

import Link from 'next/link'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Suspense } from 'react'

interface JoinFormData {
  name: string
  email: string
  password: string
  newsletter: boolean
}

function JoinForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const from = searchParams.get('from') ?? '/dashboard'

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<JoinFormData>({
    defaultValues: { newsletter: true },
  })

  async function onSubmit(data: JoinFormData) {
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const { error: msg } = await res.json()
        setError(msg ?? 'Something went wrong. Please try again.')
        return
      }

      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        setError('Account created but sign in failed. Please sign in.')
        router.push('/login')
        return
      }

      router.push(from)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left panel — editorial */}
      <div className="hidden lg:flex lg:w-1/2 bg-obsidian flex-col justify-between p-16">
        <Link href="/" className="font-display text-3xl tracking-[0.18em] uppercase text-cream">
          ANK
        </Link>
        <div>
          <p className="font-display text-display-xl text-cream font-editorial leading-tight mb-6">
            The Edit You Live In
          </p>
          <p className="text-cream/60 text-sm leading-relaxed mb-10 max-w-xs">
            Join free for unlimited access to every article, curated shopping collections, and our weekly newsletter.
          </p>
          <ul className="space-y-4">
            {[
              { icon: '◆', text: 'Unlimited access to every article' },
              { icon: '◆', text: 'Curated shopping collections' },
              { icon: '◆', text: 'Personal wishlist & saved pieces' },
              { icon: '◆', text: 'Personalised recommendations' },
              { icon: '◆', text: 'The ANK weekly newsletter' },
            ].map((item) => (
              <li key={item.text} className="flex items-center gap-3">
                <span className="text-gold text-xs">{item.icon}</span>
                <span className="text-sm text-cream/75">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-cream/30">Free membership. No payment required.</p>
      </div>

      {/* Right panel — form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 py-16 lg:px-16">
        <div className="max-w-sm mx-auto w-full">
          <Link href="/" className="lg:hidden font-display text-2xl tracking-[0.18em] uppercase text-obsidian block mb-10">
            ANK
          </Link>

          <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-3">
            Free Membership
          </p>
          <h1 className="font-display text-display-md text-obsidian mb-2">Create your account</h1>
          <p className="text-sm text-warm-gray mb-8">
            Already a member?{' '}
            <Link href="/login" className="text-obsidian underline underline-offset-2 hover:text-gold transition-colors">
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full Name"
              id="name"
              type="text"
              placeholder="Isabelle Laurent"
              {...register('name', { required: 'Please enter your name' })}
              error={errors.name?.message}
            />
            <Input
              label="Email Address"
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register('email', {
                required: 'Please enter your email',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email' },
              })}
              error={errors.email?.message}
            />
            <Input
              label="Password"
              id="password"
              type="password"
              placeholder="Min. 8 characters"
              {...register('password', {
                required: 'Please choose a password',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
              })}
              error={errors.password?.message}
            />

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 accent-obsidian"
                {...register('newsletter')}
              />
              <span className="text-xs text-warm-gray leading-relaxed">
                Send me the ANK weekly newsletter — curated fashion, beauty, and lifestyle, every Thursday.
              </span>
            </label>

            {error && (
              <p className="text-sm text-red-500 bg-red-50 border border-red-200 px-4 py-3">{error}</p>
            )}

            <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full mt-2">
              {loading ? 'Creating account…' : 'Join ANK Free'}
            </Button>
          </form>

          <p className="text-xs text-warm-gray-light mt-6 leading-relaxed">
            By creating an account you agree to our{' '}
            <Link href="/terms" className="underline hover:text-obsidian">Terms of Use</Link> and{' '}
            <Link href="/privacy" className="underline hover:text-obsidian">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function JoinPage() {
  return (
    <Suspense>
      <JoinForm />
    </Suspense>
  )
}
