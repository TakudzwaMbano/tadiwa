'use client'
import { useState } from 'react'
import { ArrowRight, Maximize2, X } from 'lucide-react'

type Project = { slug: string; title: string; category: string; image: string; order: number }
export function GalleryPreview({ projects }: { projects: Project[] }) {
 const [selected, setSelected] = useState<Project | null>(null)
 return <><div className="project-grid" id="project-grid">{projects.map((project) => <article className="project-card" key={project.slug}><button className="project-image" onClick={() => setSelected(project)} aria-label={`View illustrative image: ${project.title}`}><img src={project.image} alt={`Illustrative ${project.category.toLowerCase()} sample: ${project.title}`} loading="lazy" /><span><Maximize2 size={18} /></span></button><div className="project-caption"><div><span>{project.category} · ILLUSTRATIVE SAMPLE</span><h3>{project.title}</h3></div><button onClick={() => setSelected(project)} aria-label={`View ${project.title}`}><ArrowRight size={20} /></button></div></article>)}</div>{selected && <div className="modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close image"><X /></button><div className="modal-inner" onClick={e => e.stopPropagation()}><img src={selected.image} alt={`Illustrative sample: ${selected.title}`} /><p>{selected.title} — illustrative sample, not a completed Nest Structures project.</p></div></div>}</>
}
export function PlanPreview() {
 const [selected, setSelected] = useState<string | null>(null)
 const plans = [
  'WhatsApp Image 2026-12-07 at 10.58.53 AM.jpeg',
  'WhatsApp Image 2026-12-07 at 10.58.58 AM (1).jpeg',
  'WhatsApp Image 2026-12-07 at 10.58.58 AM.jpeg',
  'WhatsApp Image 2026-12-07 at 10.59.18 AM.jpeg',
  'WhatsApp Image 2026-12-07 at 10.59.21 AM.jpeg',
 ]
 return <>
  <div className="floor-plan-grid">
   {plans.map((file, index) => {
    const src = `/floor plans/${encodeURIComponent(file)}`
    return <article className="floor-plan-card" key={file}>
     <button className="floor-plan-image" onClick={() => setSelected(src)} aria-label={`View floor plan ${index + 1}`}>
      <img src={src} alt={`Nest Structures floor plan ${index + 1}`} loading="lazy" />
      <span><Maximize2 size={18} /></span>
     </button>
     <div className="floor-plan-caption"><span>FLOOR PLAN {String(index + 1).padStart(2, '0')}</span><button onClick={() => setSelected(src)} aria-label={`View floor plan ${index + 1}`}><ArrowRight size={18} /></button></div>
    </article>
   })}
  </div>
  {selected && <div className="modal" role="dialog" aria-modal="true" aria-label="Floor plan preview" onClick={() => setSelected(null)}>
   <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close floor plan"><X /></button>
   <div className="modal-inner" onClick={e => e.stopPropagation()}><img src={selected} alt="Full-size Nest Structures floor plan" /><p>Floor plan preview. Dimensions and specifications should be confirmed with Nest Structures.</p></div>
  </div>}
 </>
}
export function QuoteForm() {
 const [ready, setReady] = useState(false)
 function submit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const subject = encodeURIComponent('Nest Structures quote enquiry')
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nProject details:\n${data.get('message')}`)
  window.location.href = `mailto:nestywendys01@gmail.com?subject=${subject}&body=${body}`
  setReady(true)
 }
 return <form className="quote-form" onSubmit={submit}><div className="form-top"><span>YOUR PROJECT STARTS HERE</span><ArrowRight size={19} /></div><h3>Tell us what you have in mind.</h3><div className="form-row"><label>Your name<input name="name" required placeholder="Full name" /></label><label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label></div><label>Service of interest<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{['Nutec Houses','Wendy Houses','Vibracrete','Plumbing','Electrical Services','Flooring','Painting','Paving','Other'].map(s => <option key={s}>{s}</option>)}</select></label><label>Tell us about your project<textarea name="message" required placeholder="A few details about your project..." rows={3} /></label><button className="button forest" type="submit">Prepare your enquiry <ArrowRight size={16} /></button><p className="form-disclaimer">This opens your email app addressed to Nest Structures.</p>{ready && <p className="form-result" role="status">Your email draft is ready. Please review and send it from your email app.</p>}</form>
}
