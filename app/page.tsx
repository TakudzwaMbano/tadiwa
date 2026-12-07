import { ArrowDown, ArrowRight, Check, Compass, Hammer, HeartHandshake, ShieldCheck } from 'lucide-react'
import { cms } from '@/lib/cms'
import { Header } from '@/components/header'
import { GalleryPreview, PlanPreview, QuoteForm } from '@/components/interactive'

const values = [
  { icon: Hammer, title: 'Quality craftsmanship', text: 'Thoughtful details and care at every stage of the build.' },
  { icon: ShieldCheck, title: 'Durable structures', text: 'Practical spaces made with longevity in mind.' },
  { icon: Check, title: 'Reliable service', text: 'A straightforward approach from first conversation to finish.' },
  { icon: HeartHandshake, title: 'Built around you', text: 'Solutions shaped around your space, needs and vision.' },
]

export default async function Page() {
  const services = (await cms.getEntries('services')).sort((a, b) => a.data.order - b.data.order)
  const projects = (await cms.getEntries('projects')).sort((a, b) => a.data.order - b.data.order)
  return <>
    <Header />
    <main>
      <section className="hero" id="home">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <div className="eyebrow light"><span /> THOUGHTFULLY BUILT. MADE TO LAST.</div>
          <h1>Building spaces.<br /><em>Creating possibilities.</em></h1>
          <p>From modern Nutec homes to durable outdoor structures, we bring your vision to life with craftsmanship you can trust.</p>
          <div className="hero-actions"><a className="button gold" href="#services">Explore our services <ArrowRight size={16} /></a><a className="text-link light-link" href="#contact">Request a quote <ArrowRight size={16} /></a></div>
        </div>
        <div className="hero-bottom wrap"><span>BUILT TO LAST. BUILT TO GROW.</span><a href="#about">SCROLL TO DISCOVER <ArrowDown size={15} /></a><span>01 / 04</span></div>
      </section>
      <section className="intro section wrap" id="about">
        <div className="intro-image"><img src="/about-house.png" alt="Illustrative photograph of a contemporary clad home and timber deck" /><div className="image-caption"><Compass size={22} /><span>SPACES WITH<br /><strong>PURPOSE</strong></span></div></div>
        <div className="intro-copy"><div className="eyebrow"><span /> WELCOME TO NEST STRUCTURES</div><h2>Built with purpose.<br /><em>Designed for living.</em></h2><p>Good spaces do more than stand the test of time. They make room for life to happen.</p><p>At Nest Structures, we believe every build begins with a possibility. From practical building solutions to the finishing details, we create considered spaces that feel right for the way you live.</p><a className="outline-button" href="#why-us">Discover our story <ArrowRight size={16} /></a></div>
      </section>
      <section className="services section" id="services"><div className="wrap"><div className="section-heading"><div><div className="eyebrow"><span /> WHAT WE DO</div><h2>Solutions that build<br /><em>around you.</em></h2></div><p>From foundations to finishing touches, explore construction and property improvement services designed around your needs.</p></div><div className="service-grid">{services.map(({ slug, data }) => <article className="service-card" id={`service-${slug}`} key={slug}><div className="service-image"><a href={`/services/${slug}`} aria-label={`View ${data.title} service details`}><img src={data.image} alt="" loading="lazy" /></a></div><div className="service-title"><div><span className="service-number">{String(data.order).padStart(2, '0')} / SERVICE</span><h3><a href={`/services/${slug}`}>{data.title}</a></h3></div><a aria-label={`View ${data.title} service details`} href={`/services/${slug}`}><ArrowRight size={19} /></a></div><p>{data.description}</p><a className="small-link" href="#contact">ENQUIRE ABOUT THIS SERVICE <ArrowRight size={14} /></a></article>)}</div></div></section>
      <section className="projects section wrap" id="projects"><div className="section-heading"><div><div className="eyebrow"><span /> THE POSSIBILITIES</div><h2>Craftsmanship<br /><em>you can see.</em></h2></div><div><p>A closer look at the kind of spaces that inspire us. These are illustrative examples, not completed Nest Structures projects.</p><a className="small-link" href="#project-grid">EXPLORE THE GALLERY <ArrowRight size={15} /></a></div></div><GalleryPreview projects={projects.map(({slug, data}) => ({slug, ...data}))} /></section>
      <section className="video-section section" id="videos"><div className="wrap"><div className="section-heading"><div><div className="eyebrow"><span /> A CLOSER LOOK</div><h2>See our work<br /><em>in motion.</em></h2></div><div><p>There is more to every build than meets the eye. Our video gallery is coming soon.</p><a className="small-link" href="/video-gallery">VISIT THE VIDEO GALLERY <ArrowRight size={15} /></a></div></div><div className="video-grid">{['The making of a space', 'Details that make a difference', 'From vision to reality'].map((title, index) => <div className="video-card" key={title}><div className="video-thumb" style={{backgroundImage: `linear-gradient(0deg, rgba(16,61,43,.45), rgba(16,61,43,.1)), url(${index === 1 ? '/about-house.png' : '/hero-house.png'})`}}><span className="play-mark" aria-hidden="true">▶</span><span className="coming">VIDEO COMING SOON</span></div><div className="video-caption"><div><span>THE NEST JOURNAL</span><h3>{title}</h3></div><span>0{index + 1}</span></div></div>)}</div></div></section>
      <section className="plans section wrap" id="floor-plans"><div className="section-heading"><div><div className="eyebrow"><span /> ROOM TO IMAGINE</div><h2>Find a layout that<br /><em>fits your vision.</em></h2></div><p>Every great space starts with a thoughtful plan. Explore an illustrative preview while our floor plan collection is being prepared.</p></div><PlanPreview /></section>
      <section className="why section" id="why-us"><div className="wrap"><div className="why-head"><div className="eyebrow light"><span /> THE NEST DIFFERENCE</div><h2>Built on a better<br /><em>way of thinking.</em></h2><p>Great construction is about more than the finished structure. It is about the care, attention and people behind it.</p></div><div className="value-grid">{values.map(({icon: Icon,title,text}) => <div className="value" key={title}><Icon size={28} strokeWidth={1.3} /><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
      <section className="contact section wrap" id="contact"><div><div className="eyebrow"><span /> LET'S BUILD TOGETHER</div><h2>Ready to build<br /><em>something great?</em></h2><p>Tell us a little about what you have in mind. Your next chapter starts with a conversation.</p><div className="contact-note">BUILT TO LAST. BUILT TO GROW.</div></div><QuoteForm /></section>
    </main>
    <footer><div className="wrap footer-grid"><div><a href="#home" className="brand-logo footer-logo" aria-label="Nest Structures home"><img src="/logo.jpeg" alt="Nest Structures" /></a><p>Built to last. Built to grow.</p><p>Thoughtful construction for the spaces where life happens.</p></div><div><h3>EXPLORE</h3><a href="#about">About us</a><a href="#services">Our services</a><a href="#projects">Project gallery</a><a href="#floor-plans">Floor plans</a></div><div><h3>OUR SERVICES</h3><a href="#service-nutec-houses">Nutec houses</a><a href="#service-wendy-houses">Wendy houses</a><a href="#service-vibracrete">Vibracrete</a><a href="#services">View all services</a></div><div><h3>GET IN TOUCH</h3><a href="https://wa.me/27842785134">WhatsApp: 084 278 5134</a><a href="tel:+27719012337">Call: 071 901 2337</a><a href="mailto:nestywendys01@gmail.com">nestywendys01@gmail.com</a><a className="footer-cta" href="#contact">Request a quote <ArrowRight size={15} /></a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} NEST STRUCTURES. ALL RIGHTS RESERVED.</span><span>Built &amp; developed by TK Mbax <a href="tel:+263714913385">+263 714 913 385</a></span></div></footer>
    <a className="whatsapp-float" href="https://wa.me/27842785134" aria-label="Chat with us on WhatsApp"><img className="whatsapp-brand-icon" src="/WhatsApp.svg.webp" alt="" /></a>
  </>
}
