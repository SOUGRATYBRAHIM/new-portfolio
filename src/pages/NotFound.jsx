import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import Page from '../components/layout/Page'

export default function NotFound() {
  return (
    <Page className="grid min-h-[100svh] place-items-center px-6">
      <div className="text-center">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="display text-[22vw] leading-none md:text-[12rem]">Lost</h1>
        <p className="mx-auto mt-6 max-w-md text-ink-2">
          This page drifted off the map. Let’s get you back to solid ground.
        </p>
        <Link
          to="/"
          data-cursor
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
        >
          <FiArrowLeft /> Back home
        </Link>
      </div>
    </Page>
  )
}
