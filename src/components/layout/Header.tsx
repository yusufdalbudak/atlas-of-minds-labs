'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';

export default function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.setAttribute('data-theme', dark ? '' : 'dark');
  };

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/labs', label: t('labs') },
    { href: '/issues', label: t('issues') },
    { href: '/about', label: t('about') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif', color: 'var(--color-accent-teal)' }}>
              Atlas of Minds
            </span>
            <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ background: 'var(--color-bg)', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' }}>
              Labs
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors hover:opacity-80"
                style={{ color: pathname === link.href ? 'var(--color-accent-teal)' : 'var(--color-text-secondary)' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Language switcher */}
            <Link
              href={pathname}
              locale={locale === 'tr' ? 'en' : 'tr'}
              className="text-xs font-mono px-2 py-1 rounded border transition-colors"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
            >
              {locale === 'tr' ? 'EN' : 'TR'}
            </Link>

            {/* Dark mode toggle */}
            <button
              onClick={toggleDark}
              className="text-xs font-mono px-2 py-1 rounded border transition-colors"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}
              aria-label="Toggle dark mode"
            >
              {dark ? '☀' : '◑'}
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium"
                style={{ color: 'var(--color-text-secondary)' }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
