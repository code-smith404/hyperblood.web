import { BackToTop } from './components/BackToTop'
import { Comments } from './components/Comments'
import { Configure } from './components/Configure'
import { Docs } from './components/Docs'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { GitHubCta } from './components/GitHubCta'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Install } from './components/Install'
import { Native } from './components/Native'
import { Showcase } from './components/Showcase'

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" className="flex-1">
        <Hero />
        <Features />
        <Native />
        <Showcase />
        <Docs />
        <Configure />
        <Install />
        <GitHubCta />
        <Comments />
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}
