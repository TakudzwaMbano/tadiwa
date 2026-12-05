'use client'
import { useState } from 'react'
import { ArrowRight, Maximize2, X } from 'lucide-react'

type Project = { slug: string; title: string; category: string; image: string; order: number }
export function GalleryPreview({ projects }: { projects: Project[] }) {
 const [selected, setSelected] = useState<Project | null>(null)
 return <><div className="project-grid" id="project-grid">{projects.map((project) => <article className="project-card" key={project.slug}><button className="project-image" onClick={() => setSelected(project)} aria-label={`View illustrative image: ${project.title}`}><img src={project.image} alt="" loading="lazy" /><span><Maximize2 size={18} /></span></button><div className="project-caption"><div><span>{project.category} · ILLUSTRATIVE SAMPLE</span><h3>{project.title}</h3></div><button onClick={() => setSelected(project)} aria-label={`View ${project.title}`}><ArrowRight size={20} /></button></div></article>)}</div>{selected && <div className="modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close image"><X /></button><div className="modal-inner" onClick={e => e.stopPropagation()}><img src={selected.image} alt={`Illustrative sample: ${selected.title}`} /><p>{selected.title} — illustrative sample, not a completed Nest Structures project.</p></div></div>}</>
}
export function PlanPreview() {
 const [open, setOpen] = useState(false)
 return <><div className="plan-card"><div className="plan-image"><img src="/sample-plan.png" alt="Illustrative conceptual floor plan, not a construction drawing" /></div><div className="plan-copy"><span className="service-number">ILLUSTRATIVE PREVIEW</span><h3>A space to make your own.</h3><p>Actual Nest Structures plans, dimensions and specifications will be shared when available.</p><button className="outline-button" onClick={() => setOpen(true)}>View larger preview <ArrowRight size={16}/></button></div></div>{open && <div className="modal" role="dialog" aria-modal="true" aria-label="Illustrative floor plan preview" onClick={() => setOpen(false)}><button className="modal-close" onClick={() => setOpen(false)} aria-label="Close preview"><X /></button><div className="modal-inner" onClick={e => e.stopPropagation()}><img src="/sample-plan.png" alt="Illustrative conceptual floor plan" /><p>Illustrative only. Not an actual Nest Structures floor plan.</p></div></div>}</>
}
export function QuoteForm() {
 const [ready, setReady] = useState(false)
 function submit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const subject = encodeURIComponent('Nest Structures quote enquiry')
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nProject details:\n${data.get('message')}`)
  window.location.href = `mailto:?subject=${subject}&body=${body}`
  setReady(true)
 }
 return <form className="quote-form" onSubmit={submit}><div className="form-top"><span>YOUR PROJECT STARTS HERE</span><ArrowRight size={19} /></div><h3>Tell us what you have in mind.</h3><div className="form-row"><label>Your name<input name="name" required placeholder="Full name" /></label><label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label></div><label>Service of interest<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{['Nutec Houses','Wendy Houses','Vibracrete','Plumbing','Electrical Services','Flooring','Painting','Paving','Other'].map(s => <option key={s}>{s}</option>)}</select></label><label>Tell us about your project<textarea name="message" required placeholder="A few details about your project..." rows={3} /></label><button className="button forest" type="submit">Prepare your enquiry <ArrowRight size={16} /></button><p className="form-disclaimer">This opens your email app. Add the Nest Structures email address before sending.</p>{ready && <p className="form-result" role="status">Your email draft is ready. Please add the recipient and send it from your email app.</p>}</form>
}
