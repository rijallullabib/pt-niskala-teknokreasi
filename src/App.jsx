import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'
import CursorGlow from './components/CursorGlow'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const Training = lazy(() => import('./pages/Training'))
const Hardware = lazy(() => import('./pages/Hardware'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Unduh halaman lain saat browser senggang supaya perpindahan halaman
// berikutnya langsung tampil tanpa jeda pemuatan chunk.
const PRELOAD_PAGES = [
  () => import('./pages/About'),
  () => import('./pages/Services'),
  () => import('./pages/Training'),
  () => import('./pages/Hardware'),
  () => import('./pages/Contact'),
  () => import('./pages/NotFound'),
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const page = (node, scene) => (
  <PageTransition scene={scene}>
    <Suspense fallback={null}>{node}</Suspense>
  </PageTransition>
)

export default function App() {
  const location = useLocation()

  useEffect(() => {
    const preload = () => PRELOAD_PAGES.forEach((load) => load().catch(() => {}))
    const idle = window.requestIdleCallback?.(preload, { timeout: 2500 })
    const timer = idle === undefined ? setTimeout(preload, 1500) : undefined
    return () => {
      if (idle !== undefined) window.cancelIdleCallback?.(idle)
      if (timer !== undefined) clearTimeout(timer)
    }
  }, [])

  return (
    <>
      <ScrollToTop />
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={page(<Home />, 'home')} />
          <Route path="/tentang" element={page(<About />, 'about')} />
          <Route path="/layanan" element={page(<Services />, 'services')} />
          <Route path="/pelatihan" element={page(<Training />, 'training')} />
          <Route path="/hardware" element={page(<Hardware />, 'hardware')} />
          <Route path="/kontak" element={page(<Contact />, 'contact')} />
          <Route path="*" element={page(<NotFound />, 'notfound')} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
