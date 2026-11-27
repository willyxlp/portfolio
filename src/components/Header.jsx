import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navOrder, shared } from '../data/content'
import { usePrefs } from '../context/Preferences'

function LanguageSwitch() {
  const { lang, setLang, languages, t } = usePrefs()
  return (
    <div role="group" aria-label={t.ui.language} className="flex rounded-full border border-line p-0.5 text-[13px]">
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          aria-pressed={lang === l.code}
          title={l.name}
          onClick={() => setLang(l.code)}
          className={`h-8 min-w-9 rounded-full px-2.5 font-medium transition-colors ${
            lang === l.code ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme, t } = usePrefs()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? t.ui.toLight : t.ui.toDark}
      title={dark ? t.ui.toLight : t.ui.toDark}
      className="group inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink"
    >
      {dark ? (
        <Sun aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:rotate-90" />
      ) : (
        <Moon aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:-rotate-12" />
      )}
    </button>
  )
}

export default function Header() {
  const { t } = usePrefs()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-bg/85' : 'border-transparent bg-bg/0'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-bg"
      >
        {t.ui.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="whitespace-nowrap font-display text-xl font-semibold leading-none tracking-[-0.02em] transition-colors hover:text-accent sm:text-[1.4rem]">
          {shared.firstName} {shared.lastName}<span className="text-accent">.</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[15px]">
            {navOrder.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="relative py-1 text-muted transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100"
                >
                  {t.ui.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <ThemeToggle />
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line lg:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-2 sm:px-8">
            {navOrder.map((id, i) => (
              <li key={id} className="rise" style={{ '--i': i }}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-3xl font-semibold tracking-[-0.02em] transition-colors hover:text-accent"
                >
                  {t.ui.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
