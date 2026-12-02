import { useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SplitText from '../components/reactbits/SplitText'
import Magnet from '../components/reactbits/Magnet'
import AnimatedContent from '../components/reactbits/AnimatedContent'
import { portfolioData } from '../data/portfolioData'

dflrknlrknbrlw009320423//.,

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const { contact } = portfolioData
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState(INITIAL_FORM)
  const [status, setStatus] = useState({ type: 'idle', text: '' })
  const [submitting, setSubmitting] = useState(false)

  const hasFormspree = Boolean(contact.emailService?.formspreeEndpoint?.trim())
  const hasEmailJs = Boolean(
    contact.emailService?.provider === 'emailjs' &&
      contact.emailService?.emailjs?.serviceId &&
      contact.emailService?.emailjs?.templateId &&
      contact.emailService?.emailjs?.publicKey
  )
  const isServiceConfigured = hasFormspree || hasEmailJs

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', text: '' })
    }
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject || `Portfolio Inquiry from ${form.name || 'Visitor'}`
    )
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    return `mailto:${contact.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please complete all fields before submitting.',
      })
      return
    }

    if (!isServiceConfigured) {
      const mailtoHref = buildMailtoHref()
      setStatus({
        type: 'unconfigured',
        text: `Opening your email client to send to ${contact.email}. If it did not open automatically, click the button below (or configure Formspree/EmailJS in src/data/portfolioData.js).`,
      })
      window.location.href = mailtoHref
      return
    }

    setSubmitting(true)
    setStatus({ type: 'idle', text: '' })

    try {
      if (hasFormspree) {
        const res = await fetch(contact.emailService.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...form,
            _replyto: form.email,
            to_email: contact.email,
          }),
        })
        if (!res.ok) throw new Error('Formspree delivery failed.')
      } else if (hasEmailJs) {
        const { serviceId, templateId, publicKey } = contact.emailService.emailjs
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: {
              to_email: contact.email,
              from_name: form.name,
              from_email: form.email,
              subject: form.subject,
              message: form.message,
            },
          }),
        })
        if (!res.ok) throw new Error('EmailJS delivery failed.')
      }

      setStatus({
        type: 'success',
        text: 'Message transmitted successfully. Thank you for reaching out.',
      })
      setForm(INITIAL_FORM)
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Unable to send message right now. Please try direct email.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="editorial-grid-bg relative bg-[#070709] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="06"
          eyebrow="INITIATE COLLABORATION"
          title="Contact &"
          accentWord="inquiries"
          subtitle={contact.subcopy}
        />

        {/* Giant Interactive Email & Invitation Stage */}
        <div className="mb-16 border border-[#f2f0ea]/14 bg-[#0b0c10]/95 p-6 md:p-10">
          <p className="mb-4 font-mono text-xs tracking-[0.2em] text-[#c8ff2e] uppercase">
            [ DIRECT CHANNEL ]
          </p>

          <h3 className="font-display text-3xl leading-[0.98] font-extrabold tracking-tight text-[#f2f0ea] uppercase sm:text-5xl lg:text-6xl">
            <SplitText text={contact.headline} mode="words" stagger={0.05} />
          </h3>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnet strength={0.2}>
              <a
                href={`mailto:${contact.email}`}
                data-cursor="MAIL"
                className="group inline-flex items-center gap-3 border border-[#c8ff2e]/60 bg-[#c8ff2e]/10 px-5 py-3.5 font-display text-lg font-bold text-[#c8ff2e] transition-colors hover:bg-[#c8ff2e] hover:text-[#070709] sm:text-2xl"
              >
                <Mail className="h-5 w-5" />
                <span>{contact.email}</span>
              </a>
            </Magnet>

            <Magnet strength={0.22}>
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="COPY"
                className="inline-flex items-center gap-2.5 border border-[#f2f0ea]/22 bg-[#070709] px-5 py-4 font-mono text-xs tracking-[0.18em] text-[#f2f0ea] uppercase transition-colors hover:border-[#c8ff2e] hover:text-[#c8ff2e]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#c8ff2e]" />
                    <span className="text-[#c8ff2e]">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </Magnet>
          </div>
        </div>

        {/* Lower Split: Social Links + Contact Form */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Social Links */}
          <AnimatedContent className="lg:col-span-5">
            <div className="border border-[#f2f0ea]/14 bg-[#0a0b0e]">
              <div className="border-b border-[#f2f0ea]/12 px-6 py-4 font-mono text-xs tracking-[0.2em] text-[#9b9991] uppercase">
                SOCIAL &amp; NETWORK NODES
              </div>
              <div className="divide-y divide-[#f2f0ea]/10">
                {contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    className="group flex items-center justify-between px-6 py-5 transition-colors hover:bg-[#c8ff2e] hover:text-[#070709]"
                  >
                    <div>
                      <span className="block font-display text-lg font-bold uppercase">
                        {social.label}
                      </span>
                      <span className="font-mono text-xs text-[#9b9991] transition-colors group-hover:text-[#070709]/80">
                        {social.handle}
                      </span>
                    </div>
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </AnimatedContent>

          {/* Contact Form */}
          <AnimatedContent delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#f2f0ea]/14 bg-[#0a0b0e] p-6 md:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#f2f0ea]/12 pb-4">
                <span className="font-mono text-xs tracking-[0.2em] text-[#f2f0ea] uppercase">
                  TRANSMIT MESSAGE
                </span>
                <span className="font-mono text-[11px] tracking-wider text-[#9b9991] uppercase">
                  {isServiceConfigured ? 'LIVE ENDPOINT CONNECTED' : `MAILTO // ${contact.email}`}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#9b9991] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full border border-[#f2f0ea]/18 bg-[#070709] px-4 py-3 text-sm text-[#f2f0ea] placeholder:text-[#9b9991]/50 focus:border-[#c8ff2e] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#9b9991] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@domain.com"
                    className="w-full border border-[#f2f0ea]/18 bg-[#070709] px-4 py-3 text-sm text-[#f2f0ea] placeholder:text-[#9b9991]/50 focus:border-[#c8ff2e] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#9b9991] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, role inquiry, or creative commission"
                  className="w-full border border-[#f2f0ea]/18 bg-[#070709] px-4 py-3 text-sm text-[#f2f0ea] placeholder:text-[#9b9991]/50 focus:border-[#c8ff2e] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#9b9991] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share context, timeline, or ideas..."
                  className="w-full resize-y border border-[#f2f0ea]/18 bg-[#070709] px-4 py-3 text-sm text-[#f2f0ea] placeholder:text-[#9b9991]/50 focus:border-[#c8ff2e] focus:outline-none"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`mt-5 flex flex-col gap-3 border p-4 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-[#c8ff2e]/50 bg-[#c8ff2e]/10 text-[#c8ff2e]'
                      : status.type === 'unconfigured'
                        ? 'border-[#3b82f6]/50 bg-[#3b82f6]/10 text-[#f2f0ea]'
                        : 'border-red-500/50 bg-red-500/10 text-red-300'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{status.text}</span>
                  </div>

                  {status.type === 'unconfigured' && (
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex w-fit items-center gap-2 border border-[#c8ff2e] bg-[#c8ff2e] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#070709] uppercase"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send to {contact.email}</span>
                    </a>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Magnet strength={0.22}>
                  <button
                    type="submit"
                    disabled={submitting}
                    data-cursor="SEND"
                    className="inline-flex items-center gap-3 bg-[#c8ff2e] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#070709] uppercase transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    <span>{submitting ? 'Transmitting...' : 'Send Message'}</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </Magnet>

                <span className="font-mono text-[11px] text-[#9b9991]">
                  Typical response within 24–48h.
                </span>
              </div>
            </form>
          </AnimatedContent>
        </div>
      </div>
    </section>
  )
}
