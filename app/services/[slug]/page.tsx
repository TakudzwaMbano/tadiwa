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
    intro: 'Traditional Wendy houses are clad with overlapping pine boards. They are a proven, practical and cost-effective choice, with a long-standing construction method that is easy to maintain and environmentally friendly.',
    details: ['Foundations: permanent concrete slabs, wooden poles or simple wooden pallet bases', 'Plumbing: qualified plumbing work completed to South African standards', 'Electrical: certified wiring, fittings and stand-alone distribution boards', 'Decorating: skimming, cornices, flooring, painting and tiling to finish the space'],
  },
  vibracrete: {
    intro: 'Every boundary project starts with understanding the property and the area to be enclosed. Include the site details that will help describe your requirements.',
    details: ['Approximate boundary length', 'Preferred height and any gates', 'Site access and location'],
  },
  plumbing: {
    intro: 'Professional work done by qualified and certified plumbers. From a simple tap to a complete installation on a new home, plumbing and sanitation are connected to the municipal infrastructure.',
    details: ['Sinks, showers, geysers and toilets', 'New installations and repairs to existing plumbing', 'Work completed to SABS and local building compliance requirements'],
  },
  'electrical-services': {
    intro: 'Electricity is dangerous, so qualified and certified professional electricians give you peace of mind. All work is completed to SABS standards and local building regulations.',
    details: ['Interior and exterior lights', 'Plug sockets and distribution boards', 'Certified wiring for new and existing properties'],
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
  'WhatsApp Image 2026-12-09 at 9.28.12 AM.jpeg',
  'WhatsApp Image 2026-12-09 at 9.28.12 AM (1).jpeg',
  'WhatsApp Image 2026-12-09 at 9.28.13 AM.jpeg',
  'WhatsApp Image 2026-12-09 at 9.28.14 AM.jpeg',
]

const flatNutecGalleryImages = [
  'WhatsApp Image 2026-12-06 at 9.10.10 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.10.13 PM.jpeg',
  'WhatsApp Image 2026-12-06 at 9.10.15 PM.jpeg',
  'new1.jpeg',
  'new2.jpeg',
  'new3.jpeg',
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

const vibracreteGalleryImages = [
  'WhatsApp Image 2026-12-06 at 9.48.14 PM.jpeg',
  'WhatsApp Image 2026-12-07 at 9.48.49 PM (1).jpeg',
  'WhatsApp Image 2026-12-07 at 9.48.49 PM.jpeg',
  'WhatsApp Image 2026-12-07 at 9.48.50 PM.jpeg',
]

const electricalGalleryImages = [
  'WhatsApp Image 2026-12-09 at 8.25.39 AM.jpeg',
  'WhatsApp Image 2026-12-09 at 8.25.39 AM (1).jpeg',
]

const paintingGalleryImages = [
  'WhatsApp Image 2026-12-09 at 8.26.43 AM.jpeg',
  'WhatsApp Image 2026-12-09 at 8.26.44 AM.jpeg',
  'WhatsApp Image 2026-12-09 at 8.27.07 AM.jpeg',
  'WhatsApp Image 2026-12-09 at 8.27.07 AM (1).jpeg',
]

const flooringGalleryImages = [
  'WhatsApp Image 2026-12-09 at 8.33.44 AM.jpeg',
  'WhatsApp Image 2026-12-09 at 8.33.44 AM (1).jpeg',
  'WhatsApp Image 2026-12-09 at 8.33.45 AM.jpeg',
  'WhatsApp Image 2026-12-09 at 8.33.45 AM (1).jpeg',
  'WhatsApp Image 2026-12-09 at 8.33.45 AM (2).jpeg',
  'WhatsApp Image 2026-12-09 at 9.21.25 AM.jpeg',
  'WhatsApp Image 2026-12-09 at 9.21.25 AM (1).jpeg',
  'WhatsApp Image 2026-12-09 at 9.21.26 AM.jpeg',
]

const pavingGalleryImages = [
  '20 Diamond Cut Driveway Ideas for a Polished___.jpeg',
  'download (58).jpeg',
  'Part of Civil Engineering_.jpeg',
  'Stone.jpeg',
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
    title: service.data.title,
    description: service.data.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      type: 'website',
      title: `${service.data.title} | Nest Structures`,
      description: service.data.description,
      url: `/services/${slug}`,
      images: [{ url: service.data.image, alt: `${service.data.title} service by Nest Structures` }],
    },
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
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://neststructures.co.za'}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://neststructures.co.za'}/#services` },
            { '@type': 'ListItem', position: 3, name: service.data.title, item: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://neststructures.co.za'}/services/${service.slug}` },
          ],
        }) }}
      />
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
      <section className="service-assurance section">
        <div className="wrap service-assurance-grid">
          <article>
            <div className="eyebrow"><span /> YOUR CONFIDENCE</div>
            <h2>Your peace of <em>mind.</em></h2>
            <p>You should feel confident choosing Nest Structures for your next project. That is why all the work we do is guaranteed.</p>
          </article>
          <article>
            <div className="eyebrow"><span /> PROFESSIONAL STANDARDS</div>
            <h2>All work is <em>SABS compliant.</em></h2>
            <p>We employ professional people who do professional work. Safety is not negotiable, and all materials and workmanship comply with the relevant SABS guidelines and local requirements.</p>
          </article>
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
              <img src={`/nutec overlapping/${encodeURIComponent(image)}`} alt={`Nutec house example ${index + 2}`} loading="lazy" />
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
      {service.slug === 'wendy-houses' && <section className="professional-service section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> COMPLETED WITH CARE</div><h2>Fully professional <em>service.</em></h2></div>
            <p>Complete support from the foundation to the finishing touches, with qualified tradespeople and work that meets established standards.</p>
          </div>
          <div className="professional-service-grid">
            <article>
              <h3>Foundations</h3>
              <p>Permanent concrete slabs, wooden poles or simple wooden pallet bases. We will recommend the right footing for your Wendy house and property.</p>
            </article>
            <article>
              <h3>Plumbing</h3>
              <p>Our plumbers are qualified and certified, with work completed to South African standards and covered by our general guarantee. From a garden tap to complete bathroom and kitchen installations, we help the space work properly.</p>
            </article>
            <article>
              <h3>Electrical</h3>
              <p>Our electricians are fully qualified professionals who carry out certified work to South African standards, from a simple light fitting to complete house wiring and stand-alone distribution boards.</p>
            </article>
            <article>
              <h3>Decorating</h3>
              <p>Skimming walls, cornices, flooring, painting and tiling can turn your Wendy house into a comfortable home. We provide a simple, professional finish with no fuss.</p>
            </article>
            <article>
              <h3>Roofing</h3>
              <p>Roofing is completed with suitable materials and secure fixings to protect the structure from the weather. We can advise on the right roof type, covering and finishing for your Wendy house.</p>
            </article>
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
      {service.slug === 'electrical-services' && <section className="electrical-gallery section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> ELECTRICAL SERVICES</div><h2>Electrical <em>gallery.</em></h2></div>
            <p>Examples of electrical work from our project collection.</p>
          </div>
          <div className="electrical-gallery-grid">
            {electricalGalleryImages.map((image, index) => <figure key={image}>
              <img src={`/electrical/${encodeURIComponent(image)}`} alt={`Electrical project example ${index + 1}`} loading="lazy" />
              <figcaption>ELECTRICAL / {String(index + 1).padStart(2, '0')}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>}
      {service.slug === 'painting' && <section className="painting-gallery section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> PAINTING</div><h2>Painting <em>gallery.</em></h2></div>
            <p>Explore painting finishes from our project collection.</p>
          </div>
          <div className="painting-gallery-grid">
            {paintingGalleryImages.map((image, index) => <figure key={image}>
              <img src={`/painting/${encodeURIComponent(image)}`} alt={`Painting project example ${index + 1}`} loading="lazy" />
              <figcaption>PAINTING / {String(index + 1).padStart(2, '0')}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>}
      {service.slug === 'flooring' && <section className="flooring-gallery section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> FLOORING</div><h2>Flooring <em>gallery.</em></h2></div>
            <p>Explore flooring finishes from our project collection.</p>
          </div>
          <div className="flooring-gallery-grid">
            {flooringGalleryImages.map((image, index) => <figure key={image}>
              <img src={`/flooring/${encodeURIComponent(image)}`} alt={`Flooring project example ${index + 1}`} loading="lazy" />
              <figcaption>FLOORING / {String(index + 1).padStart(2, '0')}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>}
      {service.slug === 'paving' && <section className="paving-gallery section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> PAVING</div><h2>Paving <em>gallery.</em></h2></div>
            <p>Explore driveway and compound paving examples from our photo collection.</p>
          </div>
          <div className="paving-gallery-grid">
            {pavingGalleryImages.map((image, index) => <figure key={image}>
              <img src={`/paving/${encodeURIComponent(image)}`} alt={`Paving project example ${index + 1}`} loading="lazy" />
              <figcaption>PAVING / {String(index + 1).padStart(2, '0')}</figcaption>
            </figure>)}
          </div>
        </div>
      </section>}
      {service.slug === 'vibracrete' && <section className="vibracrete-gallery section">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> VIBRACRETE</div><h2>Boundary wall <em>gallery.</em></h2></div>
            <p>Explore Vibracrete boundary wall examples from our photo collection.</p>
          </div>
          <div className="vibracrete-gallery-grid">
            {vibracreteGalleryImages.map((image, index) => <figure key={image}>
              <img src={`/VIBRACRETE/${encodeURIComponent(image)}`} alt={`Vibracrete boundary wall example ${index + 1}`} loading="lazy" />
              <figcaption>VIBRACRETE / {String(index + 1).padStart(2, '0')}</figcaption>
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
