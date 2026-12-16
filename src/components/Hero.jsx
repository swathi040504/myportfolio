import { ArrowDown, FileText, MapPin } from 'lucide-react'
import { profile, stats, skillGroups } from '../data'
import { colors, Reveal } from './ui'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.06] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-purple-600/10 blur-3xl" />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 pt-28 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-gray-800 bg-gray-900/60 text-xs md:text-sm text-gray-400">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-teal-400 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-teal-500" />
            </span>
            {profile.current.role} at <span className="text-white">{profile.current.company}</span>
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight pb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500">
            {profile.name}
          </h1>
          <p className="mt-3 text-2xl md:text-4xl font-bold text-white">{profile.title}</p>
          <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">{profile.bio}</p>
          <p className="mt-4 inline-flex items-center gap-1.5 text-gray-500">
            <MapPin className="w-4 h-4" /> {profile.location}
          </p>

          <ul className="mt-8 flex flex-wrap justify-center gap-2 md:gap-3">
            {profile.tags.map((t) => (
              <li key={t.label} className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm ${colors[t.color].pill}`}>
                {t.label}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#projects"
              className="px-7 py-3 rounded-lg font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
            >
              View Projects <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 rounded-lg font-medium text-white bg-black border border-gray-800 hover:bg-gray-900 transition-colors inline-flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" /> View Resume
            </a>
          </div>
        </div>

        <Reveal className="w-full max-w-5xl mx-auto mt-16" id="skills">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800 p-4 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {skillGroups.map((g) => (
                <div key={g.title} className="p-5 md:p-6 rounded-lg bg-gray-800/50 hover:bg-gray-800/80 transition-colors">
                  <h3 className={`text-lg md:text-xl font-semibold mb-4 ${colors[g.color].text}`}>{g.title}</h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    {g.items.map((i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 shrink-0 rounded-full ${colors[g.color].dot}`} />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="w-full max-w-5xl mx-auto mt-6 grid grid-cols-3 gap-3 md:gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center rounded-lg border border-gray-800/70 py-4 px-2">
              <p className="text-2xl md:text-3xl font-bold text-white">{s.value}</p>
              <p className="mt-1 text-xs md:text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
