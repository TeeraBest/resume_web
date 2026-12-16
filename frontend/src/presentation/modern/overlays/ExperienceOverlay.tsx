import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Experience, Project } from '@core/models/resume.model'
import { formatDuration, formatMonthYear, monthsBetween } from '@core/utils/date'
import { useNarrativeStore } from '../state/narrativeStore'

interface CompanyGroup {
  company: string
  location: string | null
  roles: Experience[]
}

/** Groups consecutive roles at the same company so promotions read as one career step. */
function groupByCompany(experiences: Experience[]): CompanyGroup[] {
  return experiences.reduce<CompanyGroup[]>((groups, exp) => {
    const last = groups[groups.length - 1]
    if (last && last.company === exp.company) {
      last.roles.push(exp)
    } else {
      groups.push({ company: exp.company, location: exp.location, roles: [exp] })
    }
    return groups
  }, [])
}

function careerSpanMonths(experiences: Experience[]): number {
  if (experiences.length === 0) return 0
  const earliest = experiences.reduce((min, e) => (e.startDate < min ? e.startDate : min), experiences[0].startDate)
  return monthsBetween(earliest, null)
}

export function ExperienceOverlay({ experiences, projects }: { experiences: Experience[]; projects: Project[] }) {
  const groups = useMemo(() => groupByCompany(experiences), [experiences])
  const years = Math.floor(careerSpanMonths(experiences) / 12)
  const current = experiences.find((e) => e.isCurrent)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-auto w-full max-w-3xl px-4 sm:px-6"
    >
      <h2 className="theme-kicker text-center text-2xl font-extrabold uppercase tracking-[0.18em] md:text-3xl">
        Experience
      </h2>
      <p className="theme-glass-strong theme-text-muted mx-auto mb-5 mt-3 w-fit max-w-full rounded-full px-4 py-1.5 text-center text-xs sm:text-sm">
        {years > 0 && <span>{years}+ years</span>}
        {years > 0 && <span className="theme-text-faint"> · </span>}
        <span>{groups.length} companies</span>
        {current && (
          <span className="hidden sm:inline">
            <span className="theme-text-faint"> · </span>
            Now {current.position} at {current.company}
          </span>
        )}
      </p>

      <ol
        data-native-scroll="true"
        aria-label="Work history"
        className="relative max-h-[62vh] space-y-4 overflow-y-auto overscroll-contain pb-2 pl-6 pr-1"
      >
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-[9px] top-4 w-px bg-[rgb(var(--master-primary)/0.25)]"
        />
        {groups.map((group, i) => (
          <motion.li
            key={`${group.company}-${group.roles[0].id}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="relative"
          >
            <TimelineDot active={group.roles.some((r) => r.isCurrent)} />
            <CompanyCard group={group} projects={projects} />
          </motion.li>
        ))}
      </ol>
    </motion.div>
  )
}

function TimelineDot({ active }: { active: boolean }) {
  return (
    <span aria-hidden="true" className="absolute -left-6 top-6 flex h-[19px] w-[19px] items-center justify-center">
      {active && (
        <span className="absolute h-full w-full animate-ping rounded-full bg-[rgb(var(--master-primary)/0.35)]" />
      )}
      <span
        className={`relative h-2.5 w-2.5 rounded-full ${
          active ? 'bg-[rgb(var(--master-primary))]' : 'bg-[rgb(var(--master-primary)/0.45)]'
        }`}
      />
    </span>
  )
}

function CompanyCard({ group, projects }: { group: CompanyGroup; projects: Project[] }) {
  const first = group.roles[group.roles.length - 1]
  const last = group.roles[0]
  const totalMonths = monthsBetween(first.startDate, last.isCurrent ? null : last.endDate)

  return (
    <article className="theme-glass-strong rounded-2xl p-5">
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="theme-text-strong text-lg font-semibold">{group.company}</h3>
        <span className="theme-text-faint text-xs">
          {group.location ? `${group.location} · ` : ''}
          {formatDuration(totalMonths)}
        </span>
      </header>

      <div className={group.roles.length > 1 ? 'mt-3 space-y-5' : 'mt-1'}>
        {group.roles.map((role) => (
          <RoleBlock key={role.id} role={role} projects={projects} nested={group.roles.length > 1} />
        ))}
      </div>
    </article>
  )
}

function RoleBlock({ role, projects, nested }: { role: Experience; projects: Project[]; nested: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const openProjectDetail = useNarrativeStore((s) => s.openProjectDetail)
  const details = role.details ?? []
  const technologies = role.technologies ?? []
  const related = (role.relatedProjects ?? [])
    .map((name) => projects.find((p) => p.name === name))
    .filter((p): p is Project => Boolean(p))
  const detailCount = details.reduce((n, g) => n + g.items.length, 0)
  const panelId = `exp-details-${role.id}`

  return (
    <section className={nested ? 'border-l border-[rgb(var(--master-primary)/0.2)] pl-4' : ''}>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <p className="theme-kicker text-sm font-semibold">{role.position}</p>
        {role.isCurrent && (
          <span className="theme-chip rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
            Current
          </span>
        )}
      </div>
      <p className="theme-text-faint mt-0.5 text-xs">
        {formatMonthYear(role.startDate)} – {role.isCurrent || !role.endDate ? 'Present' : formatMonthYear(role.endDate)}
        {' · '}
        {formatDuration(monthsBetween(role.startDate, role.isCurrent ? null : role.endDate))}
      </p>

      <p className="theme-text-muted mt-3 text-sm leading-relaxed">{role.description}</p>

      {role.highlights.length > 0 && (
        <ul className="theme-text-muted mt-3 space-y-1.5 text-sm">
          {role.highlights.map((h, idx) => (
            <li key={idx} className="flex gap-2">
              <span aria-hidden="true" className="theme-kicker">
                ▹
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}

      {technologies.length > 0 && (
        <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-1.5">
          {technologies.map((t) => (
            <li key={t} className="theme-chip rounded-full px-2.5 py-1 text-[11px]">
              {t}
            </li>
          ))}
        </ul>
      )}

      {related.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="theme-text-faint text-xs">Projects:</span>
          {related.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => openProjectDetail(p.id)}
              className="rounded-full border border-[rgb(var(--master-primary)/0.35)] px-2.5 py-1 text-[11px] text-[rgb(var(--master-primary)/0.95)] transition hover:bg-[rgb(var(--master-primary)/0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[rgb(var(--master-primary))]"
            >
              {p.name} →
            </button>
          ))}
        </div>
      )}

      {detailCount > 0 && (
        <>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => setExpanded((v) => !v)}
            className="theme-kicker mt-4 inline-flex items-center gap-1.5 rounded-md text-xs font-semibold uppercase tracking-wider hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--master-primary))]"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-90' : ''}`}
              fill="currentColor"
            >
              <path d="M9 6l6 6-6 6V6z" />
            </svg>
            {expanded ? 'Hide details' : `Show details (${detailCount})`}
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={panelId}
                key="details"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-3 space-y-4 rounded-xl bg-[rgb(var(--master-primary)/0.05)] p-4">
                  {details.map((group) => (
                    <div key={group.title}>
                      <h4 className="theme-text-strong text-xs font-semibold uppercase tracking-wider">{group.title}</h4>
                      <ul className="theme-text-muted mt-2 space-y-1.5 text-sm">
                        {group.items.map((item, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span aria-hidden="true" className="theme-text-faint">
                              –
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </section>
  )
}
