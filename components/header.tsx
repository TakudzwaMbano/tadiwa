'use client'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowRight, ChevronDown, ClipboardList, Menu, Phone, Tag, X } from 'lucide-react'

const services = ['Nutec Houses','Wendy Houses','Vibracrete','Plumbing','Electrical Services','Flooring','Painting','Paving']
const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-')

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const sectionHref = (id: string) => `${pathname === '/' ? '' : '/'}#${id}`

  return <header className="header">
    <div className="nav-wrap wrap">
      <a className="brand-logo" href={sectionHref('home')} aria-label="Nest Structures home">
        <img src="/logo.jpeg" alt="Nest Structures" />
      </a>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation" onClick={() => setOpen(false)}>
        <a href={sectionHref('home')}>Home</a>
        <a href={sectionHref('about')}>About Us</a>
        <div className="nav-dropdown">
          <a href={sectionHref('services')}>Services <ChevronDown size={14} /></a>
          <div className="dropdown">{services.map(item => <a key={item} href={`/services/${slug(item)}`}>{item}</a>)}</div>
        </div>
        <div className="nav-dropdown">
          <a href={sectionHref('projects')}>Gallery <ChevronDown size={14} /></a>
          <div className="dropdown"><a href={sectionHref('projects')}>Project Gallery</a><a href="/video-gallery">Video Gallery</a></div>
        </div>
        <a href={sectionHref('floor-plans')}>Floor Plans</a>
        <a href={sectionHref('contact')}>Contact Us</a>
        <a className="mobile-quote" href={sectionHref('contact')}>Get a quote <ArrowRight size={15} /></a>
      </nav>
      <a className="nav-quote" href={sectionHref('contact')}>GET A QUOTE <ArrowRight size={15} /></a>
      <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <div className="mobile-actions wrap" aria-label="Quick contact actions">
      <a href={sectionHref('contact')}><Tag size={16} aria-hidden="true" />GET INSTANT PRICE</a>
      <a href={sectionHref('contact')}><ClipboardList size={16} aria-hidden="true" />START QUOTE CHAT</a>
      <a href="https://wa.me/27842785134"><img className="whatsapp-brand-icon" src="/WhatsApp.svg.webp" alt="" />WHATSAPP US</a>
      <a href="tel:+27719012337"><Phone size={16} aria-hidden="true" />CALL 071 901 2337</a>
    </div>
    {pathname !== '/wendy-house-price-guide' && <a className="price-guide-tab" href="/wendy-house-price-guide" aria-label="Open the Wendy house price guide">
      <Tag size={16} aria-hidden="true" /><span>WENDY HOUSE PRICE GUIDE</span>
    </a>}
  </header>
}
