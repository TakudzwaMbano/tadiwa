'use client'
import { useState } from 'react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'

const services = ['Nutec Houses','Wendy Houses','Vibracrete','Plumbing','Electrical Services','Flooring','Painting','Paving']
const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-')
export function Header() {
  const [open, setOpen] = useState(false)
  return <header className="header"><div className="nav-wrap wrap"><a className="brand-logo" href="#home" aria-label="Nest Structures home"><img src="/logo.jpeg" alt="Nest Structures" /></a><nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation" onClick={() => setOpen(false)}><a href="#home">Home</a><a href="#about">About Us</a><div className="nav-dropdown"><a href="#services">Services <ChevronDown size={14} /></a><div className="dropdown">{services.map(item => <a key={item} href={`#service-${slug(item)}`}>{item}</a>)}</div></div><div className="nav-dropdown"><a href="#projects">Gallery <ChevronDown size={14} /></a><div className="dropdown"><a href="#projects">Project Gallery</a><a href="#videos">Video Gallery</a></div></div><a href="#floor-plans">Floor Plans</a><a href="#contact">Contact Us</a><a className="mobile-quote" href="#contact">Get a quote <ArrowRight size={15} /></a></nav><a className="nav-quote" href="#contact">GET A QUOTE <ArrowRight size={15} /></a><button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header>
}
