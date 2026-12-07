import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Header } from '@/components/header'
import { cms } from '@/lib/cms'

const serviceGuidance: Record<string, { intro: string; details: string[] }> = {
  'nutec-houses': {
    intro: 'Tell us about the space you have in mind and how you plan to use it. A few early details help us understand what you are looking for.',
    details: ['Approximate size and preferred layout', 'Intended use for the space', 'Site location and any access considerations'],
  },
  'wendy-houses': {
    intro: 'Share what you need from your Wendy house, where it will be placed, and the space available. We can use those details to start the conversation.',
    details: ['Approximate dimensions and layout', 'How you plan to use the structure', 'Placement and access at your property'],
  },
  vibracrete: {
    intro: 'Every boundary project starts with understanding the property and the area to be enclosed. Include the site details that will help describe your requirements.',
    details: ['Approximate boundary length', 'Preferred height and any gates', 'Site access and location'],
  },
  plumbing: {
    intro: 'Describe the plumbing work you have in mind, where it is needed, and whether it is part of a new project or an existing space.',
    details: ['The rooms or areas involved', 'The work or fixtures you have in mind', 'Any relevant details about the existing setup'],
  },
  'electrical-services': {
    intro: 'Let us know which areas and electrical requirements you would like to discuss, along with a little context about the property.',
    details: ['The rooms or areas involved', 'The work you are planning', 'Whether the space is new or existing'],
  },
  flooring: {
    intro: 'The room, the intended use, and the finish you prefer are useful starting points when discussing flooring for your space.',
    details: ['Rooms or areas to be covered', 'Approximate floor area', 'Any preferred materials, colours, or finishes'],
  },
  painting: {
    intro: 'Share which surfaces need attention and the finish you are hoping to achieve, whether you are refreshing a room or planning a broader update.',
    details: ['Interior or exterior areas', 'Approximate surfaces or rooms involved', 'Preferred colours or finish, if known'],
  },
  paving: {
    intro: 'Describe the outdoor area you would like to improve and how it needs to work for your property.',
    details: ['Approximate area to be paved', 'How the space will be used', 'Site access and any preferred finish'],
  },
}

const nutecGalleryImages = [
  'WhatsApp Image 2026-12-06 at 8.11.01 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.02 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.07 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.08 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.09 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.10 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.11 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.12 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.15 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.16 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.19 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.11.20 PM.jpeg',
]

const flatNutecGalleryImages = [
  'WhatsApp Image 2026-12-06 at 9.10.10 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.10.13 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.10.15 PM.jpeg',
]

const wendyGalleryImages = [
  'WhatsApp Image 2026-12-06 at 8.16.25 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.16.21 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.16.29 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.16.31 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.16.34 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 8.16.35 PM.jpeg',
]

const plumbingGalleryImages = [
  'WhatsApp Image 2026-12-06 at 9.30.21 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.30.24 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.30.27 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.30.27 PM (1).jpeg',
  'WhatsApp Image 2026-12-06 at 9.30.28 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.30.29 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.30.30 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.30.30 PM (1).jpeg',
  'WhatsApp Image 2026-12-06 at 9.30.31 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.30.36 PM.jpeg',
]

async function getServices() {
  return (await cms.getEntries('services')).sort((a, b) => a.data.order - b.data.order)
}

async function getService(slug: string) {
  const services = await getServices()
  return services.find(service => service.slug === slug)
}

export async function generateStaticParams() {
  const services = await getServices()
  return services.map(service => ({ slug: service.slug }))
}

type ServicePageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = await getService(slug)
  if (!service) return { title: 'Service not found | Nest Structures' }
  return {
    title: `${service.data.title} | Nest Structures`,
    description: service.data.description,
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const services = await getServices()
  const service = services.find(item => item.slug === slug)
  if (!service) notFound()

  const guidance = serviceGuidance[service.slug]
  const relatedServices = services.filter(item => item.slug !== service.slug).slice(0, 3)

  return <>
    <Header />
    <main>
      <section className="service-detail-hero section">
        <div className="wrap">
          <a className="service-back-link" href="/#services"><ArrowLeft size={15} /> All services</a>
          <div className="service-detail-grid">
            <div className="service-detail-copy">
              <div className="eyebrow"><span /> NEST STRUCTURES / OUR SERVICES</div>
              <h1>{service.data.title}</h1>
              <p className="service-detail-lead">{service.data.description}</p>
              <p>{guidance.intro}</p>
              <div className="service-detail-actions">
                <a className="button forest" href="/#contact">Request a quote <ArrowRight size={16} /></a>
                <a className="outline-button" href="https://wa.me/27842785134"><img className="whatsapp-brand-icon" src="/WhatsApp.svg.webp" alt="" /> WhatsApp us</a>
                {service.slug === 'wendy-houses' && <a className="outline-button" href="/wendy-house-price-guide">View price guide <ArrowRight size={16} /></a>}
              </div>
            </div>
            <div className="service-detail-image">
              <img src={service.data.image} alt={`${service.data.title} service`} />
            </div>
          </div>
        </div>
      </section>
      {service.slug === 'nutec-houses' && <section className="flat-nutec-gallery section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> FLAT BOARD NUTEC</div><h2>Flat Board <em>Nutec.</em></h2></div>
            <p>Explore Flat Board Nutec house examples from our photo collection.</p>
          </div>
          <div className="nutec-gallery-grid">
            {flatNutecGalleryImages.map((image, index) => <figure key={image}>
              <img src={`/fLat/${image}`} alt={`Flat Board Nutec house example ${index + 1}`} loading="lazy" />
              <figcaption>FLAT BOARD NUTEC / {String(index + 1).padStart(2, '0')}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>}
      {service.slug === 'nutec-houses' && <section className="nutec-gallery section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> NUTEC OVERLAPPING</div><h2>Nutec <em>Overlapping.</em></h2></div>
            <p>Explore Nutec Overlapping house examples from our photo collection.</p>
          </div>
          <div className="nutec-gallery-grid">
            {nutecGalleryImages.slice(1).map((image, index) => <figure key={image}>
              <img src={`/nutec overlapping/${image}`} alt={`Nutec house example ${index + 2}`} loading="lazy" />
              <figcaption>NUTEC HOUSE / {String(index + 2).padStart(2, '0')}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>}
      {service.slug === 'wendy-houses' && <section className="wendy-gallery section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> WENDY HOUSES</div><h2>Explore the <em>gallery.</em></h2></div>
            <p>A closer look at Wendy house examples from our photo collection.</p>
          </div>
          <div className="wendy-gallery-grid">
            {wendyGalleryImages.slice(1).map((image, index) => <figure key={image}>
              <img src={`/wendy/${image}`} alt={`Wendy house example ${index + 2}`} loading="lazy" />
              <figcaption>WENDY HOUSE / {String(index + 2).padStart(2, '0')}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>}
      {service.slug === 'plumbing' && <section className="plumbing-gallery section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> PLUMBING</div><h2>Plumbing <em>gallery.</em></h2></div>
            <p>A selection of plumbing and bathroom photos from our collection.</p>
          </div>
          <div className="plumbing-gallery-grid">
            {plumbingGalleryImages.map((image, index) => <figure key={image}>
              <img src={`/PLUMBING/${image}`} alt={`Plumbing project example ${index + 1}`} loading="lazy" />
              <figcaption>PLUMBING / {String(index + 1).padStart(2, '0')}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>}
      <section className="service-detail-info section wrap">
        <div>
          <div className="eyebrow"><span /> START WITH THE DETAILS</div>
          <h2>Tell us what you<br /><em>have in mind.</em></h2>
        </div>
        <div>
          <p>When you get in touch, these details can help us understand your {service.data.title.toLowerCase()} enquiry:</p>
          <ul>{guidance.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
          <a className="small-link" href="/#contact">TALK THROUGH YOUR PROJECT <ArrowRight size={15} /></a>
        </div>
      </section>
      <section className="service-related section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> MORE FROM NEST STRUCTURES</div><h2>Explore our other<br /><em>services.</em></h2></div>
            <a className="small-link" href="/#services">VIEW ALL SERVICES <ArrowRight size={15} /></a>
          </div>
          <div className="service-related-grid">
            {relatedServices.map(related => <a className="service-related-card" href={`/services/${related.slug}`} key={related.slug}>
              <span>{String(related.data.order).padStart(2, '0')} / SERVICE</span>
              <h3>{related.data.title}</h3>
              <p>{related.data.description}</p>
              <ArrowRight size={18} aria-hidden="true" />
            </a>)}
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
