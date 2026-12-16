import { useState } from 'react'
import { FileText, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data'
import { GithubIcon, LinkedinIcon, Reveal, SectionHeading } from './ui'

const inputClass =
  'w-full px-4 py-2.5 rounded-lg border border-gray-700 bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-colors'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Opens the visitor's email app with the message filled in. No backend needed.
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <SectionHeading eyebrow="Get in touch" title="Let's Work Together">
          Looking for a full stack developer who can take a feature from the database to the browser? Send me a message.
        </SectionHeading>

        <Reveal className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-gray-400 mb-10">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
            <Mail className="w-4 h-4" /> {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/-/g, '')}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
            <Phone className="w-4 h-4" /> {profile.phone}
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4" /> {profile.location}
          </span>
        </Reveal>

        <Reveal as="form" onSubmit={onSubmit} className="max-w-lg mx-auto space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
            <input id="name" name="name" required value={form.name} onChange={update} className={inputClass} placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <input id="email" name="email" type="email" required value={form.email} onChange={update} className={inputClass} placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
            <textarea id="message" name="message" rows={5} required value={form.message} onChange={update} className={`${inputClass} resize-none`} placeholder="Tell me about your project or role" />
          </div>
          <button type="submit" className="w-full px-6 py-3 rounded-lg font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition-opacity">
            Send Message
          </button>
        </Reveal>

        <div className="mt-14 flex flex-col items-center gap-8">
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3 bg-black border border-gray-800 text-white rounded-lg font-medium hover:bg-gray-900 transition-colors inline-flex items-center gap-2"
          >
            <FileText className="w-5 h-5" /> View Resume
          </a>
          <div className="flex justify-center gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg">
              <GithubIcon className="w-6 h-6" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg">
              <LinkedinIcon className="w-6 h-6" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
