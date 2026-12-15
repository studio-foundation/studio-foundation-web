'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { NAV_HREFS, GITHUB_URL } from '@/lib/nav';
import { StudioWordmark } from '@arianeguay/design-system';
import LangSwitch from './LangSwitch';
import s from './Header.module.css';

const PRIMARY_NAV = ['mission', 'install', 'contribute'] as const;

function useIsActive(href: string): boolean {
  const pathname = usePathname();
  // Strip locale prefix (/fr/...) before comparing
  const normalized = pathname.replace(/^\/[a-z]{2}(\/|$)/, '/');
  return href === '/' ? normalized === '/' : normalized.startsWith(href);
}

function NavLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const active = useIsActive(href);
  return (
    <Link
      href={href}
      className={`${className} ${active ? s.navLinkActive : ''}`}
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

function NavLinks({ linkClassName, onNavigate }: { linkClassName: string; onNavigate?: () => void }) {
  const t = useTranslations('nav');
  return (
    <>
      {PRIMARY_NAV.map((key) => (
        <NavLink key={key} href={NAV_HREFS[key]} className={linkClassName} onClick={onNavigate}>
          {t(key)}
        </NavLink>
      ))}
      <a
        href={GITHUB_URL}
        className={`${linkClassName} ${s.navLinkExternal}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
      >
        {t('github')}
      </a>
    </>
  );
}

export default function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Back/forward navigation changes the path without a click inside the menu.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={s.header}>
      <div className={s.inner}>
        <Link href="/" className={s.wordmarkLink} aria-label="Studio Foundation — Home">
          <StudioWordmark size={20} onDark />
        </Link>

        <nav className={s.nav} aria-label="Primary navigation">
          <NavLinks linkClassName={s.navLink} />
        </nav>

        <div className={s.right}>
          <LangSwitch />
          <button
            ref={buttonRef}
            type="button"
            className={s.menuButton}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {t('menu')}
          </button>
        </div>
      </div>

      <nav id={menuId} className={s.menu} aria-label="Primary navigation" hidden={!menuOpen}>
        <NavLinks linkClassName={s.menuLink} onNavigate={() => setMenuOpen(false)} />
      </nav>
    </header>
  );
}
