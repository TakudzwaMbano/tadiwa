import { ArrowRight } from 'lucide-react'
import { Header } from '@/components/header'

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="video-coming-soon section">
          <div className="wrap">
            <div className="video-coming-soon-card">
              <span className="video-coming-soon-label">404 / PAGE NOT FOUND</span>
              <h1>This page could not be found.</h1>
              <p>The page may have moved or the address may be incorrect. Explore our main services or get in touch.</p>
              <div className="video-coming-soon-actions">
                <a className="button forest" href="/">Back to home <ArrowRight size={16} /></a>
                <a className="outline-button" href="/#services">View services</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
