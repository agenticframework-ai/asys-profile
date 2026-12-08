import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Project Portfolio', href: '/projects' },
  { label: 'Clients', href: '/clients' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-primary-foreground/10 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1400px] px-4 py-2 md:px-8 md:py-3 2xl:py-2">
        <div className="flex flex-col items-center gap-3 border-t border-primary-foreground/15 pt-3 text-sm text-white/65 xl:flex-row xl:justify-between">
          <p>© 2026 ASYS Insta Power Pvt Ltd. All rights reserved.</p>
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 xl:flex-nowrap"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="whitespace-nowrap py-1 text-sm font-semibold text-white/70 transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a
              href="mailto:asysippl@gmail.com"
              aria-label="Email asysippl at gmail"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors hover:border-accent hover:text-accent"
            >
              <Icon name="EnvelopeIcon" size={18} />
            </a>
            <a
              href="https://www.asys.co.in"
              aria-label="ASYS website"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors hover:border-accent hover:text-accent"
            >
              <Icon name="GlobeAltIcon" size={18} />
            </a>
          </div>
          <p className="font-mono-num text-xs">CIN: U31901UP2017PTC089003</p>
        </div>
      </div>
    </footer>);

}