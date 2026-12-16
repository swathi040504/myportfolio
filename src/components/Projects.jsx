import { Sparkles } from 'lucide-react'
import { projects } from '../data'
import { colors, Reveal, SectionHeading } from './ui'

const GAP = 12 // px between boxes in a row (matches gap-3)

// Horizontal centre of box i in a row of n boxes, as a CSS length.
const centre = (i, n) => `calc((100% - ${GAP * (n - 1)}px) / ${n} * ${i + 0.5} + ${GAP * i}px)`

function Connector({ top, bottom }) {
  const lines = []
  for (let i = 0; i < top; i++) {
    lines.push(<span key={`t${i}`} className="absolute top-0 h-1/2 w-px bg-gray-600" style={{ left: centre(i, top) }} />)
  }
  for (let i = 0; i < bottom; i++) {
    lines.push(<span key={`b${i}`} className="absolute bottom-0 h-1/2 w-px bg-gray-600" style={{ left: centre(i, bottom) }} />)
  }
  const widest = Math.max(top, bottom)
  if (widest > 1) {
    lines.push(
      <span
        key="h"
        className="absolute top-1/2 h-px bg-gray-600"
        style={{ left: centre(0, widest), right: `calc(100% - ${centre(widest - 1, widest)})` }}
      />,
    )
  }
  return <div className="relative h-5 md:h-6" aria-hidden="true">{lines}</div>
}

function Diagram({ rows, title }) {
  return (
    <div className="bg-black/30 rounded-xl p-4 md:p-6 h-full flex flex-col">
      <h4 className="text-sm font-semibold text-gray-400 mb-4">{title}</h4>
      <div className="bg-black/50 rounded-lg px-3 py-6 md:px-6 md:py-8 flex-1 flex flex-col justify-center">
        <div role="list" aria-label={title}>
          {rows.map((row, r) => (
            <div key={r} role="listitem">
              {r > 0 && <Connector top={rows[r - 1].length} bottom={row.length} />}
              <div className="flex gap-3">
                {row.map((n) => (
                  <div
                    key={n.label}
                    className="flex-1 min-w-0 rounded-md border px-2 py-2.5 md:py-3 text-center text-xs md:text-sm leading-snug"
                    style={{ background: colors[n.color].fill, borderColor: colors[n.color].stroke, color: colors[n.color].label }}
                  >
                    {n.label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  return (
    <Reveal as="article" className="bg-gray-900/50 rounded-xl border border-gray-800 overflow-hidden hover:border-gray-700 transition-colors">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 md:p-8">
        <div>
          <p className="font-mono text-xs text-gray-500 mb-2">PROJECT 0{index + 1}</p>
          <h3 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h3>
          <p className="mt-1 text-purple-400 text-sm md:text-base">{project.subtitle}</p>
          <p className="mt-4 text-gray-400">{project.description}</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.groups.map((g) => (
              <div key={g.heading}>
                <h4 className={`text-sm font-semibold mb-3 ${colors[g.color].text}`}>{g.heading}</h4>
                <ul className="space-y-1.5 text-sm text-gray-400">
                  {g.items.map((i) => (
                    <li key={i}>• {i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-teal-400 mb-3 inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> {project.highlights.heading}
            </h4>
            <ul className="space-y-1.5 text-sm text-gray-400">
              {project.highlights.items.map((i) => (
                <li key={i}>• {i}</li>
              ))}
            </ul>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="px-2.5 py-1 rounded-md bg-gray-800/80 border border-gray-700/60 font-mono text-xs text-gray-300">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <Diagram rows={project.diagram} title={project.diagramTitle} />
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="What I've built" title="Full Stack Projects">
          Production work at Homewala across frontend, backend, database, cloud and automation.
        </SectionHeading>
        <div className="space-y-10 md:space-y-16">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
