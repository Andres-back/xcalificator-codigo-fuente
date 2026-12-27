import { ArrowRight } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { ThemeToggle } from '@/components/ui';
import { routes } from '@/config/routes';

export function PublicSiteHeader() {
  return (
    <header className="relative z-20 border-b border-border/80 bg-surface/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-18 max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-3 sm:px-6 lg:px-8">
        <Link to={routes.home} className="focus-ring flex items-center gap-3 rounded-xl" aria-label="XCalificator, inicio">
          <img src="/branding/logo-mark.webp" alt="" className="h-11 w-11 rounded-xl object-contain" />
          <div className="hidden sm:block">
            <p className="font-display text-lg font-extrabold leading-none">XCalificator</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Plataforma educativa abierta</p>
          </div>
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link to={routes.login} className="focus-ring inline-flex min-h-11 items-center rounded-xl border border-border px-3 text-xs font-bold transition hover:bg-surface-2 sm:px-4 sm:text-sm">
            Ingresar
          </Link>
          <Link to={routes.register} className="focus-ring inline-flex min-h-11 items-center gap-1 rounded-xl bg-brand-600 px-3 text-xs font-bold text-white shadow-sm transition hover:bg-brand-700 sm:gap-2 sm:px-4 sm:text-sm">
            Crear cuenta <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden="true" />
          </Link>
        </div>
        <NavLink to={routes.about} className="focus-ring inline-flex min-h-11 w-full items-center justify-center rounded-xl px-3 text-sm font-bold text-muted transition hover:bg-surface-2 hover:text-fg aria-[current=page]:bg-surface-2 aria-[current=page]:text-fg min-[400px]:w-auto">
          Acerca de
        </NavLink>
      </div>
    </header>
  );
}
