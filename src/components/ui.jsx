import { useEffect, useRef } from 'react'

// Static class names so Tailwind can find them.
export const colors = {
  blue: {
    text: 'text-blue-400',
    pill: 'bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20',
    dot: 'bg-blue-500',
    fill: 'rgba(59,130,246,0.15)',
    stroke: '#3b82f6',
    label: '#bfdbfe',
  },
  purple: {
    text: 'text-purple-400',
    pill: 'bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20',
    dot: 'bg-purple-500',
    fill: 'rgba(168,85,247,0.15)',
    stroke: '#a855f7',
    label: '#e9d5ff',
  },
  teal: {
    text: 'text-teal-400',
    pill: 'bg-teal-500/10 text-teal-400 ring-1 ring-teal-500/20',
    dot: 'bg-teal-500',
    fill: 'rgba(20,184,166,0.15)',
    stroke: '#14b8a6',
    label: '#99f6e4',
  },
}

export function Reveal({ children, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export function SectionHeading({ eyebrow, title, children }) {
  return (
    <Reveal className="text-center mb-12 md:mb-16">
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-gray-500 mb-3">{eyebrow}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
      {children && <p className="mt-4 text-gray-400 max-w-2xl mx-auto">{children}</p>}
    </Reveal>
  )
}

export function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}
