import { useState } from 'react'

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormState({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className="section-padding py-20 md:py-28 lg:py-36 bg-noir text-ivory">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <div className="reveal">
          <p className="label-text mb-3 text-gold">Get in Touch</p>
          <h2 className="heading-lg mb-6 md:mb-8">
            Let's Create<br />Something Beautiful
          </h2>
          <p className="text-ivory/50 leading-relaxed mb-10 max-w-md">
            Whether you're launching a collection, redesigning a space, or reimagining your brand — we'd love to hear from you.
          </p>

          <div className="space-y-6">
            <ContactItem label="Studio" value="14 Rue du Faubourg, Paris" />
            <ContactItem label="Email" value="hello@maison-eclat.com" />
            <ContactItem label="Phone" value="+33 1 42 86 00 00" />
          </div>

          <div className="flex gap-4 mt-10">
            {['Instagram', 'Pinterest', 'Behance'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs uppercase tracking-widest text-ivory/40 hover:text-gold transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="reveal space-y-6" style={{ transitionDelay: '0.15s' }}>
          <FormField
            label="Name"
            name="name"
            value={formState.name}
            onChange={handleChange}
            required
          />
          <FormField
            label="Email"
            name="email"
            type="email"
            value={formState.email}
            onChange={handleChange}
            required
          />
          <div>
            <label htmlFor="message" className="block text-xs uppercase tracking-widest text-ivory/40 mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formState.message}
              onChange={handleChange}
              required
              className="w-full bg-transparent border border-ivory/15 px-4 py-3 text-ivory placeholder-ivory/25 focus:border-gold focus:outline-none transition-colors resize-none"
              placeholder="Tell us about your project..."
            />
          </div>
          <button
            type="submit"
            className="btn-primary bg-gold hover:bg-terracotta border-none w-full sm:w-auto justify-center"
          >
            {submitted ? 'Message Sent ✓' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  )
}

function ContactItem({ label, value }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-widest text-ivory/30 mb-1">{label}</p>
      <p className="text-ivory/80">{value}</p>
    </div>
  )
}

function FormField({ label, name, type = 'text', value, onChange, required }) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs uppercase tracking-widest text-ivory/40 mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-transparent border border-ivory/15 px-4 py-3 text-ivory placeholder-ivory/25 focus:border-gold focus:outline-none transition-colors"
        placeholder={`Your ${label.toLowerCase()}`}
      />
    </div>
  )
}
