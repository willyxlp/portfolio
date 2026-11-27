import { usePrefs } from './context/Preferences'
import useReveal from './hooks/useReveal'
import Header from './components/Header'
import Hero from './components/Hero'
import Story from './components/Story'
import Now from './components/Now'
import Work from './components/Work'
import Skills from './components/Skills'
import Contact from './components/Contact'

export default function App() {
  const { lang } = usePrefs()
  useReveal([lang])

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Story />
        <Now />
        <Work />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
