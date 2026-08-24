import { Suspense, lazy } from 'react'
import { AnimatePresence } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ThemeProvider } from './lib/ThemeContext'
import SmoothScroll from './lib/SmoothScroll'
import Cursor from './components/ui/Cursor'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'

// Secondary routes are code-split so the landing bundle stays lean.
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const NotFound = lazy(() => import('./pages/NotFound'))

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Cursor />
        <Navbar />
        <Suspense fallback={<div className="min-h-[100svh]" aria-hidden />}>
          <AnimatedRoutes />
        </Suspense>
        <Footer />
      </SmoothScroll>
    </ThemeProvider>
  )
}
