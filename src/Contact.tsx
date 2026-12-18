import { useState, type FormEvent } from 'react'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const encode = (data: Record<string, string>) =>
  new URLSearchParams(data).toString()

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data: Record<string, string> = { 'form-name': 'contact' }
    new FormData(form).forEach((v, k) => {
      data[k] = String(v)
    })
    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-done">
        <div className="check">✓</div>
        <h3>Message sent!</h3>
        <p>Thanks for reaching out. I'll get back to you soon.</p>
        <button className="btn" onClick={() => setStatus('idle')}>Send another</button>
      </div>
    )
  }

  return (
    <form name="contact" method="POST" className="contact-form" onSubmit={onSubmit}>
      <input type="hidden" name="form-name" value="contact" />
      {/* honeypot: real visitors never see or fill this */}
      <p className="hp" aria-hidden="true">
        <label>Don't fill this out <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>
      <div className="row">
        <label>
          <span>Name</span>
          <input name="name" required maxLength={100} placeholder="Jane Doe" autoComplete="name" />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" required maxLength={150} placeholder="jane@company.com" autoComplete="email" />
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input name="subject" required maxLength={150} placeholder="Let's work together" />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" required rows={6} maxLength={4000} placeholder="Tell me a bit about what you have in mind…" />
      </label>
      <button className="btn primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      {status === 'error' && (
        <p className="form-error" role="alert">
          Something went wrong. Please try again, or email me directly.
        </p>
      )}
    </form>
  )
}
