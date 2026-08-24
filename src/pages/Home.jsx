import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Page from '../components/layout/Page'
import Hero from '../components/sections/Hero'
import Work from '../components/sections/Work'
import About from '../components/sections/About'
import Skills from '../components/sections/Skills'
import Experience from '../components/sections/Experience'
import Contact from '../components/sections/Contact'
import { useSmoothScroll } from '../lib/SmoothScroll'

export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const api = useSmoothScroll()

  // When arriving from another route via a nav link, scroll to the target
  // section once the page transition + layout have settled.
  useEffect(() => {
    const target = location.state?.scrollTo
    if (!target) return
    const t = setTimeout(() => {
      const el = document.getElementById(target)
      if (el) {
        if (api?.scrollTo) api.scrollTo(el, { offset: -70 })
        else el.scrollIntoView({ block: 'start' })
      }
      // clear state so refresh / back doesn't re-trigger the scroll
      navigate('/', { replace: true, state: {} })
    }, 360)
    return () => clearTimeout(t)
  }, [location.state, api, navigate])

  return (
    <Page>
      <Hero />
      <Work />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </Page>
  )
}
