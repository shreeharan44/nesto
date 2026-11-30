'use client'

import { FormEvent, useState } from 'react'
import { ArrowUpRight, MessageCircle } from 'lucide-react'

export function Enquiry() {
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [occupation, setOccupation] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const data = new FormData(form)
    const mobile = String(data.get('mobile') || '').replace(/[\s()-]/g, '')
    if (!/^(?:\+91|91)?[6-9]\d{9}$/.test(mobile)) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      form.querySelector<HTMLInputElement>('#mobile')?.focus()
      return
    }

    setError('')
    setLoading(true)
    const message = [
      'Hello NESTO Team!',
      "I'm interested in staying at NESTO – The Signature Homestay.",
      'Here are my details:',
      `Name: ${data.get('name')}`,
      `Mobile Number: ${data.get('mobile')}`,
      `Occupation: ${data.get('occupation')}`,
      `Institution / Company: ${data.get('institution')}`,
      `Preferred Sharing: ${data.get('sharing')}`,
      `Room Preference: ${data.get('room')}`,
      `Expected Move-in Date: ${data.get('movein')}`,
      `Estimated Duration of Stay: ${data.get('duration')}`,
      "I'm interested in knowing more about the accommodation and availability.",
      'Thank you!',
    ].join('\n')

    window.open(`https://wa.me/918825824170?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setLoading(false)
    setSubmitted(true)
  }

  return <section className="enquiry" id="contact"><div className="enquiry-decor" aria-hidden="true"><span className="decor-plant">✳</span><span className="decor-mug" /><span className="decor-books">━━<br />━━<br />━━</span></div><div className="enquiry-heading"><p className="eyebrow eyebrow-dark">YOUR NEXT CHAPTER</p><h2>Book your bed<br /><em>today.</em></h2><p>Looking for a comfortable place to stay? Enquire now and we&apos;ll get back to you shortly.</p><a className="button button-rose" href="https://wa.me/918525996605" target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chat on WhatsApp</a></div><form className="enquiry-form" onSubmit={handleSubmit} noValidate><div className="form-title"><span>01 — 08</span><h3>Tell us a little about you.</h3></div><div className="form-grid"><label>Full name<input name="name" autoComplete="name" placeholder="Your name" required /></label><label>Mobile number<input id="mobile" name="mobile" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" required aria-invalid={error ? true : undefined} aria-describedby={error ? 'mobile-error' : undefined} /></label><label>Occupation<select name="occupation" required value={occupation} onChange={(event) => setOccupation(event.target.value)}><option value="">Select one</option><option>Student</option><option>Working Professional</option></select></label><label>Preferred sharing<select name="sharing" required defaultValue=""><option value="" disabled>Choose sharing</option><option>Single</option><option>2 Sharing</option><option>3 Sharing</option><option>4 Sharing</option></select></label><label>{occupation === 'Student' ? 'Institution / College name' : occupation === 'Working Professional' ? 'Company name' : 'Institution / Company name'}<input name="institution" autoComplete="organization" placeholder="Name" required /></label><label>Room preference<select name="room" required defaultValue=""><option value="" disabled>Select room preference</option><option>AC</option><option>Non-AC</option></select></label><label>Estimated duration of stay<select name="duration" required defaultValue=""><option value="" disabled>Select duration</option><option>Less than 3 months</option><option>3–6 months</option><option>6–12 months</option><option>More than 1 year</option><option>Not decided yet</option></select></label><label>Expected move-in date<input name="movein" type="date" required /></label></div>{error && <p className="form-error" id="mobile-error" role="alert">{error}</p>}{submitted && <p className="form-success" role="status">Your enquiry is ready in WhatsApp. Review and send it there. Your form details remain here until you clear them.</p>}<button className="button button-rose form-submit" type="submit" disabled={loading}>{loading ? 'Preparing…' : 'Continue to WhatsApp'} <ArrowUpRight size={16} /></button><p className="form-privacy">Your details are only added to a WhatsApp message when you choose to continue.</p></form></section>
}
