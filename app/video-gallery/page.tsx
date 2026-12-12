import type { Metadata } from 'next'
import { ArrowRight, Clapperboard } from 'lucide-react'
import { Header } from '@/components/header'

export const metadata: Metadata = {
  title: 'Video Gallery Coming Soon',
  description: 'Our technical team is working on the Nest Structures video gallery. Check back soon for updates.',
  alternates: { canonical: '/video-gallery' },
}

export default function VideoGalleryPage() {
  return <>
    <Header />
    <main id="main-content">
      <section className="video-coming-soon section">
        <div className="wrap">
          <div className="eyebrow"><span /> NEST STRUCTURES / VIDEO GALLERY</div>
          <div className="video-coming-soon-card">
            <div className="video-coming-soon-icon"><Clapperboard size={32} strokeWidth={1.4} /></div>
            <span className="video-coming-soon-label">COMING SOON</span>
            <h1>Our video gallery is on its way.</h1>
            <p>Our technical team is working on it. Check back soon for videos and updates from Nest Structures.</p>
            <div className="video-coming-soon-actions">
              <a className="button forest" href="/">Back to home <ArrowRight size={16} /></a>
              <a className="outline-button" href="https://wa.me/27842785134"><img className="whatsapp-brand-icon" src="/WhatsApp.svg.webp" alt="" /> Contact us on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer className="service-detail-footer">
      <div className="wrap service-footer-row">
        <a href="/">Nest Structures</a>
        <a href="tel:+27719012337">Call 071 901 2337</a>
        <a href="mailto:nestywendys01@gmail.com">nestywendys01@gmail.com</a>
        <span>Built &amp; developed by TK Mbax <a href="tel:+263714913385">+263 714 913 385</a></span>
      </div>
    </footer>
    <a className="whatsapp-float" href="https://wa.me/27842785134" aria-label="Chat with us on WhatsApp"><img className="whatsapp-brand-icon" src="/WhatsApp.svg.webp" alt="" /></a>
  </>
}
