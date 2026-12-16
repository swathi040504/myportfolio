import { Briefcase, CalendarDays, MapPin } from 'lucide-react'
import { experience, education, certifications } from '../data'
import { Reveal, SectionHeading } from './ui'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Where I work" title="Experience" />

        <Reveal className="relative rounded-xl border border-gray-800 bg-gray-900/50 p-6 md:p-10 overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-teal-500" />
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold">{experience.role}</h3>
                <p className="text-purple-400 font-medium">
                  {experience.company} <span className="text-gray-500">· {experience.type}</span>
                </p>
              </div>
            </div>
            <div className="text-sm text-gray-400 space-y-1 md:text-right">
              <p className="inline-flex items-center gap-1.5 md:justify-end">
                <CalendarDays className="w-4 h-4" /> {experience.period}
              </p>
              <p className="flex items-center gap-1.5 md:justify-end">
                <MapPin className="w-4 h-4" /> {experience.location}
              </p>
            </div>
          </div>

          <ul className="mt-8 grid md:grid-cols-2 gap-x-8 gap-y-3 text-gray-300">
            {experience.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm md:text-base">
                <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-teal-500" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <Reveal className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
            <h3 className="text-sm font-semibold text-blue-400 mb-4">Education</h3>
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.degree}>
                  <div className="flex justify-between gap-4">
                    <p className="font-medium">{e.degree}</p>
                    <p className="text-sm text-gray-500 shrink-0">{e.year}</p>
                  </div>
                  <p className="text-sm text-gray-400">
                    {e.school} · <span className="text-gray-300">{e.score}</span>
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="rounded-xl border border-gray-800 bg-gray-900/50 p-6">
            <h3 className="text-sm font-semibold text-purple-400 mb-4">Certifications</h3>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {certifications.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="mt-[7px] w-1.5 h-1.5 shrink-0 rounded-full bg-purple-500" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
