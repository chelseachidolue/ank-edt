import Link from 'next/link'
import { FooterNewsletter } from './FooterNewsletter'

const EDITORIAL = [
  { label: 'Style', href: '/style' },
  { label: 'Beauty', href: '/beauty' },
  { label: 'Lifestyle', href: '/lifestyle' },
  { label: 'Culture', href: '/culture' },
  { label: 'Shopping', href: '/shopping' },
]

const MEMBER = [
  { label: 'Join Free', href: '/join' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Wishlist', href: '/wishlist' },
  { label: 'Reading List', href: '/reading-list' },
  { label: 'Newsletter', href: '/dashboard#newsletter' },
]

const COMPANY = [
  { label: 'About ANK', href: '/about' },
  { label: 'Advertise', href: '/advertise' },
  { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
]

export function Footer() {
  return (
    <footer className="bg-obsidian text-cream mt-24">
      {/* Newsletter band */}
      <div className="border-b border-white/10">
        <div className="container-site py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-md">
            <p className="font-display text-display-sm text-cream mb-2">The ANK Edit</p>
            <p className="text-warm-gray-light text-sm leading-relaxed">
              Our weekly dispatch: the most important fashion, beauty, and cultural moments, curated for the discerning reader.
            </p>
          </div>
          <FooterNewsletter />
        </div>
      </div>

      {/* Links grid */}
      <div className="container-site py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-2xl tracking-[0.18em] uppercase mb-4">ANK</p>
            <p className="text-sm text-warm-gray-light leading-relaxed">
              The definitive luxury editorial platform for fashion, beauty, and the art of living well.
            </p>
          </div>

          {/* Editorial */}
          <div>
            <p className="text-[0.65rem] font-medium tracking-[0.14em] uppercase text-gold mb-4">Editorial</p>
            <ul className="space-y-2.5">
              {EDITORIAL.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-warm-gray-light hover:text-cream transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Membership */}
          <div>
            <p className="text-[0.65rem] font-medium tracking-[0.14em] uppercase text-gold mb-4">Membership</p>
            <ul className="space-y-2.5">
              {MEMBER.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-warm-gray-light hover:text-cream transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-[0.65rem] font-medium tracking-[0.14em] uppercase text-gold mb-4">Company</p>
            <ul className="space-y-2.5">
              {COMPANY.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-warm-gray-light hover:text-cream transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-warm-gray-light">
            © {new Date().getFullYear()} ANK Editorial Ltd. All rights reserved.
          </p>
          <p className="text-xs text-warm-gray-light text-center sm:text-right max-w-sm">
            ANK Editorial participates in affiliate programmes. We may earn commission on purchases made through our links.
          </p>
        </div>
      </div>
    </footer>
  )
}
