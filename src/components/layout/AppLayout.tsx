import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useLocale } from '../../hooks/useLocale'
import { cn } from '../../utils/cn'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function AppLayout() {
  const { t } = useLocale()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const drawerRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = drawerRef.current
    if (!dialog) return
    if (menuOpen && !dialog.open) dialog.showModal()
    if (!menuOpen && dialog.open) dialog.close()
  }, [menuOpen])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:shadow"
      >
        {t('app.skipToContent')}
      </a>

      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 border-e border-border bg-surface lg:block">
        <Sidebar />
      </aside>

      {/* Mobile drawer: native <dialog> provides focus trapping and Escape handling. */}
      <dialog
        ref={drawerRef}
        onClose={() => setMenuOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setMenuOpen(false)}
        className={cn(
          'fixed inset-y-0 start-0 m-0 h-dvh max-h-none w-72 max-w-[85vw] border-e border-border bg-surface p-0 backdrop:bg-black/40 lg:hidden',
        )}
      >
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label={t('nav.closeMenu')}
          className="absolute end-3 top-4 rounded-md p-1.5 text-muted hover:bg-surface-hover hover:text-fg"
        >
          <X aria-hidden className="size-4" />
        </button>
        <Sidebar onNavigate={() => setMenuOpen(false)} />
      </dialog>

      <div className="lg:ps-64">
        <Topbar onOpenMenu={() => setMenuOpen(true)} />
        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-7xl px-4 py-6 outline-none sm:px-6 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
