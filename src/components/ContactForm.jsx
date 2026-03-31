import { useState } from 'react'

export function ContactForm() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatus('submitted')
    event.currentTarget.reset()
  }

  return (
    <form className="contact-form info-card" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" required />
        </label>
        <label>
          Company
          <input type="text" name="company" placeholder="Company name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="name@company.com" required />
        </label>
        <label>
          Phone
          <input type="tel" name="phone" placeholder="+91 00000 00000" />
        </label>
        <label className="full-width">
          Message
          <textarea
            name="message"
            rows="6"
            placeholder="Tell us about your business, product interest, or support need."
            required
          ></textarea>
        </label>
      </div>
      <button type="submit" className="button button-primary">
        Send Enquiry
      </button>
      <p className={`form-status ${status === 'submitted' ? 'is-success' : ''}`}>
        {status === 'submitted'
          ? 'Thanks, your enquiry has been recorded for follow-up.'
          : 'We usually respond with the right product guidance and next steps.'}
      </p>
    </form>
  )
}
