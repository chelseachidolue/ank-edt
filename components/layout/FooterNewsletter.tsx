'use client'

import { useState } from 'react'

export function FooterNewsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setState('loading')
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setState('done')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <p className="text-sm text-cream/70">
        Thank you — you&apos;re on the list. The ANK Edit arrives every Thursday.
      </p>
    )
  }

  return (
    <form className="flex gap-0 w-full max-w-sm" onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        required
        disabled={state === 'loading'}
        className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-cream text-sm placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors disabled:opacity-60"
      />
      <button
        type="submit"
        disabled={state === 'loading'}
        className="px-6 py-3 bg-gold text-white text-xs font-medium tracking-wide hover:bg-gold-dark transition-colors whitespace-nowrap disabled:opacity-60"
      >
        {state === 'loading' ? '…' : 'Subscribe'}
      </button>
    </form>
  )
}
