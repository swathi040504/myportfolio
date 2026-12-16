import { Sparkles } from 'lucide-react'
import { projects } from '../data'
import { colors, Reveal, SectionHeading } from './ui'

const W = 400
const H = 300
const PAD = 20
const ROW_H = 40
const GAP_X = 16

function Diagram({ rows, title }) {
  const spacing = (H - PAD * 2 - rows.length * ROW_H) / (rows.length - 1)
  const laid = rows.map((row, r) => {
    const y = PAD + r * (ROW_H + spacing)
    const w = (W - PAD * 2 - GAP_X * (row.length - 1)) / row.length
    return row.map((node, i) => ({ ...node, x: PAD + i * (w + GAP_X), y, w }))
  })

  const lines = []
  for (let r = 0; r < laid.length - 1; r++) {
    const top = laid[r]
    const bottom = laid[r + 1]
    const y1 = top[0].y + ROW_H
    const y2 = bottom[0].y
    const mid = (y1 + y2) / 2
    const centers = [...top, ...bottom].map((n) => n.x + n.w / 2)
    top.forEach((n, i) => lines.push(<line key={`t${r}-${i}`} x1={n.x + n.w / 2} y1={y1} x2={n.x + n.w / 2} y2={mid} />))
    bottom.forEach((n, i) => lines.push(<line key={`b${r}-${i}`} x1={n.x + n.w / 2} y1={mid} x2={n.x + n.w / 2} y2={y2} />))
    if (Math.min(...centers) !== Math.max(...centers)) {
      lines.push(<line key={`h${r}`} x1={Math.min(...centers)} y1={mid} x2={Math.max(...centers)} y2={mid} />)
    }
  }

  return (
    <div className="bg-black/30 rounded-xl p-5 md:p-6 h-full flex flex-col">
      <h4 className="text-sm font-semibold text-gray-400 mb-4">{title}</h4>
      <div className="aspect-[4/3] bg-black/50 rounded-lg p-3 md:p-4 flex-1">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" role="img" aria-label={title}>
          <g stroke="#4b5563" strokeWidth="1.5">{lines}</g>
          {laid.flat().map((n) => (
            <g key={`${n.label}-${n.x}-${n.y}`}>
              <rect x={n.x} y={n.y} width={n.w} height={ROW_H} rx="6" fill={colors[n.color].fill} stroke={colors[n.color].stroke} strokeWidth="1.2" />
              <text
                x={n.x + n.w / 2}
                y={n.y + ROW_H / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fill={colors[n.color].label}
                fontSize="12"
                fontFamily="Geist, sans-serif"
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>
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
