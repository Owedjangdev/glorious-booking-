import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { MenuIcon, CloseIcon } from '../ui/icons';
import { Logo } from '../ui/Logo';

const navLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/catalogue', label: 'Prestations' },
  { to: '/faq', label: 'FAQ' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  // Ferme le menu mobile à chaque changement de route.
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-noir text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" onClick={close} aria-label="Glorious Touch — Accueil">
          <Logo size="sm" tone="light" />
        </Link>

        {/* Navigation desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-colors hover:text-or',
                  isActive ? 'text-or' : 'text-white',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/reservation"
            className="rounded-lg bg-or px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-or-light"
          >
            Réserver
          </Link>
        </nav>

        {/* Bouton menu mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          className="text-white md:hidden"
        >
          {open ? <CloseIcon width={28} height={28} /> : <MenuIcon width={28} height={28} />}
        </button>
      </div>

      {/* Menu mobile déroulant */}
      {open && (
        <nav className="border-t border-white/10 bg-noir px-4 pb-6 pt-2 md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={close}
              className={({ isActive }) =>
                cn(
                  'block rounded-lg px-3 py-3 text-base font-medium transition-colors',
                  isActive ? 'text-or' : 'text-white hover:text-or',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/reservation"
            onClick={close}
            className="mt-2 block rounded-lg bg-or px-6 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-or-light"
          >
            Réserver
          </Link>
        </nav>
      )}
    </header>
  );
}
