import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { Header } from '@/components/header'

export const metadata: Metadata = {
  title: 'Wendy House Price Guide',
  description: 'Compare starting prices for Nutec overlapping, flat board and Wooden Wendy houses by size.',
  alternates: { canonical: '/wendy-house-price-guide' },
}

type SizePrice = {
  size: string
  area: number
  nutec: number | null
  flat: number | null
  wooden: number | null
}

const sizes: SizePrice[] = [
  { size: '2 x 3', area: 6, nutec: 13900, flat: 13450, wooden: 13000 },
  { size: '3 x 3', area: 9, nutec: 20700, flat: 14400, wooden: 13900 },
  { size: '3 x 4', area: 12, nutec: 23800, flat: 15850, wooden: 15000 },
  { size: '3 x 6', area: 18, nutec: 27400, flat: 19450, wooden: 17800 },
  { size: '3 x 7', area: 21, nutec: 28350, flat: 21650, wooden: 21500 },
  { size: '3 x 9', area: 27, nutec: 32650, flat: 23450, wooden: 22450 },
  { size: '4 x 6', area: 24, nutec: 29400, flat: 25450, wooden: 25450 },
  { size: '3 x 12', area: 36, nutec: 41500, flat: 32650, wooden: 30650 },
  { size: '6 x 6', area: 36, nutec: 52500, flat: 30850, wooden: 28500 },
  { size: '6 x 9', area: 54, nutec: 61450, flat: 34500, wooden: 37750 },
  { size: '6 x 12', area: 72, nutec: 69500, flat: 45650, wooden: 43800 },
  { size: '9 x 9', area: 81, nutec: 75800, flat: 62750, wooden: 44450 },
]

function formatPrice(price: number) {
  return `R ${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`
}

const customQuoteUrl = `https://wa.me/27842785134?text=${encodeURIComponent('Hello Nest Structures, I would like a custom Wendy house quote.')}`

export default function WendyHousePriceGuidePage() {
  return <>
    <Header />
    <main id="main-content">
      <section className="price-guide-hero section">
        <div className="wrap">
          <div className="eyebrow light"><span /> WENDY HOUSES / PRICE GUIDE</div>
          <h1>Wendy house <em>price guide.</em></h1>
          <p>Starting prices for Wendy houses by size and build type. Find your size and ask for a quote on WhatsApp.</p>
          <a className="button gold" href="#price-table">Browse prices <ArrowRight size={16} /></a>
        </div>
      </section>
      <div className="price-guide-content section">
        <div className="wrap">
          <section className="price-category" id="price-table">
            <div className="price-category-heading">
              <div className="eyebrow"><span /> STARTING PRICES</div>
              <h2>Wendy house prices</h2>
              <p>Prices for Nutec overlapping, flat board and Wooden Wendy houses.</p>
            </div>
            <div className="price-table-scroll" role="region" aria-label="Wendy house prices" tabIndex={0}>
              <table className="price-table">
                <thead>
                  <tr><th scope="col">Size (m)</th><th scope="col">Area</th><th scope="col">Nutec overlapping</th><th scope="col">Flat boards</th><th scope="col">Wooden Wendy</th></tr>
                </thead>
                <tbody>
                  {sizes.map(size => <tr key={size.size}>
                    <td>{size.size}</td>
                    <td>{size.area} m&#178;</td>
                    <td>{size.nutec ? formatPrice(size.nutec) : '-'}</td>
                    <td>{size.flat ? formatPrice(size.flat) : '-'}</td>
                    <td>{size.wooden ? formatPrice(size.wooden) : '-'}</td>
                  </tr>)}
                </tbody>
              </table>
            </div>
          </section>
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
