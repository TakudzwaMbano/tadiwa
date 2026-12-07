import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { Header } from '@/components/header'

export const metadata: Metadata = {
  title: 'Wendy House Price Guide | Nest Structures',
  description: 'Compare starting prices for wooden and Nutec Wendy houses by size and roof type.',
}

type SizePrice = {
  width: string
  length: string
  flat: number
  pitched: number
}

type PriceCategory = {
  id: string
  title: string
  description: string
  quoteBuildType: string
  sizes: SizePrice[]
}

const priceCategories: PriceCategory[] = [
  {
    id: 'wooden-wendy-houses',
    title: 'Wooden Wendy houses',
    description: 'Timber-walled Wendy houses. Quick to put up and good for garden rooms, offices and play space.',
    quoteBuildType: 'Wooden Wendy house',
    sizes: [
      { width: '2m', length: '2m', flat: 12000, pitched: 12500 },
      { width: '2.4m', length: '2.4m', flat: 13000, pitched: 13500 },
      { width: '2.4m', length: '3m', flat: 13000, pitched: 13500 },
      { width: '3m', length: '3m', flat: 14500, pitched: 15000 },
      { width: '3m', length: '4m', flat: 16000, pitched: 16500 },
      { width: '3m', length: '6m', flat: 18000, pitched: 18500 },
      { width: '3m', length: '9m', flat: 25000, pitched: 25500 },
      { width: '3m', length: '12m', flat: 32000, pitched: 33000 },
      { width: '4m', length: '6m', flat: 24000, pitched: 24500 },
      { width: '6m', length: '6m', flat: 30000, pitched: 31000 },
      { width: '6m', length: '9m', flat: 40000, pitched: 42000 },
      { width: '6m', length: '12m', flat: 45000, pitched: 47000 },
      { width: '9m', length: '9m', flat: 48000, pitched: 50000 },
    ],
  },
  {
    id: 'nutec-large-boards',
    title: 'Nutec Wendy houses, large boards',
    description: 'Large Nutec boards are cut to fit each wall, with joined boards on bigger walls. This is the faster, lower-cost way to get a Nutec Wendy house.',
    quoteBuildType: 'Nutec Wendy house with large boards',
    sizes: [
      { width: '2m', length: '2m', flat: 12000, pitched: 12500 },
      { width: '2.4m', length: '2.4m', flat: 13000, pitched: 13500 },
      { width: '2.4m', length: '3m', flat: 13500, pitched: 14000 },
      { width: '3m', length: '3m', flat: 15000, pitched: 15500 },
      { width: '3m', length: '4m', flat: 17000, pitched: 18000 },
      { width: '3m', length: '6m', flat: 20000, pitched: 21000 },
      { width: '3m', length: '9m', flat: 24000, pitched: 25000 },
      { width: '3m', length: '12m', flat: 34000, pitched: 35000 },
      { width: '4m', length: '6m', flat: 26000, pitched: 27000 },
      { width: '6m', length: '6m', flat: 32000, pitched: 33000 },
      { width: '6m', length: '9m', flat: 36000, pitched: 37000 },
      { width: '6m', length: '12m', flat: 48000, pitched: 50000 },
      { width: '9m', length: '9m', flat: 64000, pitched: 66000 },
    ],
  },
  {
    id: 'nutec-overlapping',
    title: 'Nutec Wendy houses, overlapping',
    description: 'Nutec planks are laid horizontally, each overlapping the one below. Water drips off each plank instead of running down the wall, and the look matches a traditional Wendy house.',
    quoteBuildType: 'Nutec Wendy house with overlapping boards',
    sizes: [
      { width: '2m', length: '2m', flat: 17000, pitched: 17500 },
      { width: '2.4m', length: '2.4m', flat: 18000, pitched: 19000 },
      { width: '2.4m', length: '3m', flat: 20000, pitched: 21000 },
      { width: '3m', length: '3m', flat: 22000, pitched: 23000 },
      { width: '3m', length: '4m', flat: 25000, pitched: 27000 },
      { width: '3m', length: '6m', flat: 28000, pitched: 30000 },
      { width: '3m', length: '9m', flat: 36000, pitched: 38000 },
      { width: '3m', length: '12m', flat: 45000, pitched: 48000 },
      { width: '6m', length: '6m', flat: 54000, pitched: 56000 },
      { width: '6m', length: '9m', flat: 62000, pitched: 65000 },
      { width: '9m', length: '9m', flat: 78000, pitched: 80000 },
    ],
  },
]

function formatPrice(price: number) {
  return `R ${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`
}

function quoteUrl(buildType: string, width: string, length: string) {
  const message = `Hello Nest Structures, I would like a quote for a ${buildType}: ${width} wide by ${length} long.`
  return `https://wa.me/27842785134?text=${encodeURIComponent(message)}`
}

const customQuoteUrl = `https://wa.me/27842785134?text=${encodeURIComponent('Hello Nest Structures, I would like a custom Wendy house quote.')}`

export default function WendyHousePriceGuidePage() {
  return <>
    <Header />
    <main>
      <section className="price-guide-hero section">
        <div className="wrap">
          <div className="eyebrow light"><span /> WENDY HOUSES / PRICE GUIDE</div>
          <h1>Wendy house <em>price guide.</em></h1>
          <p>Starting prices for Wendy houses by size and roof type. Pick a build type, find your size, and ask for a quote on WhatsApp.</p>
          <a className="button gold" href="#wooden-wendy-houses">Browse prices <ArrowRight size={16} /></a>
        </div>
      </section>
      <div className="price-guide-content section">
        <div className="wrap">
          {priceCategories.map(category => <section className="price-category" id={category.id} key={category.id}>
            <div className="price-category-heading">
              <div className="eyebrow"><span /> STARTING PRICES</div>
              <h2>{category.title}</h2>
              <p>{category.description}</p>
            </div>
            <div className="price-table-scroll" role="region" aria-label={`${category.title} prices`} tabIndex={0}>
              <table className="price-table">
                <thead>
                  <tr><th scope="col">Width</th><th scope="col">Length</th><th scope="col">Flat roof</th><th scope="col">Pitched roof</th><th scope="col">Quote</th></tr>
                </thead>
                <tbody>
                  {category.sizes.map(size => <tr key={`${size.width}-${size.length}`}>
                    <td>{size.width}</td>
                    <td>{size.length}</td>
                    <td>{formatPrice(size.flat)}</td>
                    <td>{formatPrice(size.pitched)}</td>
                    <td><a className="price-quote-link" href={quoteUrl(category.quoteBuildType, size.width, size.length)} target="_blank" rel="noopener noreferrer">Get quote <ArrowRight size={14} /></a></td>
                  </tr>)}
                </tbody>
              </table>
            </div>
          </section>)}
          <p className="price-guide-note">These sizes and prices are a base guide and a starting point for your project. Contact us for a consultation and we will work out your exact needs and tailor a quote to them.</p>
          <a className="button forest price-guide-custom-quote" href={customQuoteUrl} target="_blank" rel="noopener noreferrer">
            <img className="whatsapp-brand-icon" src="/WhatsApp.svg.webp" alt="" /> Ask for a custom quote on WhatsApp <ArrowRight size={16} />
          </a>
        </div>
      </div>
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
