import { Download } from './components/sections/download/Download.tsx'
import { Faq } from './components/sections/Faq.tsx'
import { Features } from './components/sections/Features.tsx'
import { Footer } from './components/sections/Footer.tsx'
import { Header } from './components/sections/Header.tsx'
import { Hero } from './components/sections/Hero.tsx'
import { HowItWorks } from './components/sections/HowItWorks.tsx'
import { useReleases } from './releases/useReleases.ts'

export default function App() {
  const releases = useReleases()
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <div id="top" />
      <Header />
      <main id="main">
        <Hero releases={releases} />
        <Features />
        <Download releases={releases} />
        <HowItWorks />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
