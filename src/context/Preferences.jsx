import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { content, languages } from '../data/content'

// Language + colour theme, remembered in the visitor's browser.

const PrefsContext = createContext(null)

const read = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const write = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* storage unavailable: the choice just isn't remembered */
  }
}

function initialLang() {
  const saved = read('lang')
  if (saved && content[saved]) return saved
  const browser = (navigator.language || 'en').slice(0, 2)
  return content[browser] ? browser : 'en'
}

function initialTheme() {
  const saved = read('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function PreferencesProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = content[lang].meta.title
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const setLang = useCallback((code) => {
    if (!content[code]) return
    write('lang', code)
    setLangState(code)
    // Soft fade so the language change feels intentional.
    const main = document.getElementById('main')
    if (main?.animate && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      main.animate([{ opacity: 0.15 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' })
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      write('theme', next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ lang, setLang, languages, theme, toggleTheme, t: content[lang] }),
    [lang, setLang, theme, toggleTheme],
  )

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
}

export const usePrefs = () => useContext(PrefsContext)
