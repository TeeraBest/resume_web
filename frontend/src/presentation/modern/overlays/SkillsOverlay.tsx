import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import type { Experience, Project, Skill, SkillLevel } from '@core/models/resume.model'

const LEVELS: SkillLevel[] = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT']

const LEVEL_LABEL: Record<SkillLevel, string> = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
  EXPERT: 'Expert',
}

const ALL = 'All'

interface SkillsOverlayProps {
  skills: Skill[]
  experiences: Experience[]
  projects: Project[]
}

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9#+]/g, '')

/** Where a skill is evidenced by name in the data: roles and projects that list it as a technology. */
function findEvidence(skill: Skill, experiences: Experience[], projects: Project[]) {
  const key = normalize(skill.name)
  const matches = (tech: string) => {
    const t = normalize(tech)
    return t.length > 1 && (t === key || key.startsWith(t) || t.startsWith(key))
  }
  return {
    roles: experiences.filter((e) => (e.technologies ?? []).some(matches)),
    projects: projects.filter((p) => p.technologies.some(matches)),
  }
}

export function SkillsOverlay({ skills, experiences, projects }: SkillsOverlayProps) {
  const categories = useMemo(() => {
    const names: string[] = []
    for (const s of skills) if (!names.includes(s.category)) names.push(s.category)
    return names
  }, [skills])

  const [category, setCategory] = useState<string>(ALL)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const visible = useMemo(() => {
    const list = category === ALL ? skills : skills.filter((s) => s.category === category)
    return [...list].sort((a, b) => LEVELS.indexOf(b.level) - LEVELS.indexOf(a.level))
  }, [skills, category])

  const selected = skills.find((s) => s.id === selectedId) ?? null
  const evidence = useMemo(
    () => (selected ? findEvidence(selected, experiences, projects) : null),
    [selected, experiences, projects],
  )
  const expertCount = skills.filter((s) => s.level === 'EXPERT').length

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-auto w-full max-w-4xl px-4 sm:px-6"
    >
      <h2 className="theme-kicker text-center text-2xl font-extrabold uppercase tracking-[0.18em] md:text-3xl">Skills</h2>
      <p className="theme-glass-strong theme-text-muted mx-auto mb-4 mt-3 w-fit max-w-full rounded-full px-4 py-1.5 text-center text-xs sm:text-sm">
        {skills.length} skills · {categories.length} areas · {expertCount} at expert level
      </p>

      <div
        role="tablist"
        aria-label="Skill areas"
        className="mb-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible"
      >
        {[ALL, ...categories].map((name) => {
          const active = name === category
          return (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setCategory(name)
                setSelectedId(null)
              }}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[rgb(var(--master-primary))] ${
                active
                  ? 'border-transparent bg-[rgb(var(--master-primary)/0.92)] text-black/90'
                  : 'theme-glass-strong theme-text-muted hover:border-[rgb(var(--master-primary)/0.5)]'
              }`}
            >
              {name}
            </button>
          )
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
        <ul
          data-native-scroll="true"
          aria-label="Skills"
          className="theme-glass-strong grid max-h-[46vh] content-start gap-1.5 overflow-y-auto overscroll-contain rounded-2xl p-3 sm:grid-cols-2 md:max-h-[50vh]"
        >
          {visible.map((skill) => {
            const active = skill.id === selectedId
            return (
              <li key={skill.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(active ? null : skill.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[rgb(var(--master-primary))] ${
                    active
                      ? 'border-[rgb(var(--master-primary)/0.7)] bg-[rgb(var(--master-primary)/0.14)]'
                      : 'border-transparent hover:bg-[rgb(var(--master-primary)/0.08)]'
                  }`}
                >
                  <span className="theme-text-strong text-sm font-medium">{skill.name}</span>
                  <LevelMeter level={skill.level} />
                </button>
              </li>
            )
          })}
        </ul>

        <aside
          aria-live="polite"
          data-native-scroll="true"
          className="theme-glass-strong max-h-[46vh] overflow-y-auto overscroll-contain rounded-2xl p-4 md:max-h-[50vh]"
        >
          {selected && evidence ? (
            <SkillDetail skill={selected} evidence={evidence} />
          ) : (
            <div className="flex h-full min-h-[8rem] flex-col justify-center text-center">
              <p className="theme-text-strong text-sm font-semibold">Pick a skill</p>
              <p className="theme-text-faint mt-1 text-xs leading-relaxed">
                See how strong it is and where it was used in my roles and projects.
              </p>
              <Legend />
            </div>
          )}
        </aside>
      </div>
    </motion.div>
  )
}

function LevelMeter({ level }: { level: SkillLevel }) {
  const filled = LEVELS.indexOf(level) + 1
  return (
    <span className="flex shrink-0 gap-0.5" role="img" aria-label={LEVEL_LABEL[level]}>
      {LEVELS.map((_, i) => (
        <span
          key={i}
          className={`h-1.5 w-3.5 rounded-full ${
            i < filled ? 'bg-[rgb(var(--master-primary))]' : 'bg-[rgb(var(--master-primary)/0.18)]'
          }`}
        />
      ))}
    </span>
  )
}

function Legend() {
  return (
    <ul className="mx-auto mt-4 space-y-1.5 text-left">
      {LEVELS.slice()
        .reverse()
        .map((level) => (
          <li key={level} className="flex items-center justify-between gap-4">
            <span className="theme-text-muted text-xs">{LEVEL_LABEL[level]}</span>
            <LevelMeter level={level} />
          </li>
        ))}
    </ul>
  )
}

function SkillDetail({
  skill,
  evidence,
}: {
  skill: Skill
  evidence: { roles: Experience[]; projects: Project[] }
}) {
  const used = evidence.roles.length + evidence.projects.length > 0
  return (
    <div>
      <p className="theme-kicker text-[11px] font-semibold uppercase tracking-wider">{skill.category}</p>
      <h3 className="theme-text-strong mt-1 text-xl font-bold">{skill.name}</h3>
      <div className="mt-2 flex items-center gap-2">
        <LevelMeter level={skill.level} />
        <span className="theme-text-muted text-xs">{LEVEL_LABEL[skill.level]}</span>
      </div>

      {skill.description && <p className="theme-text-muted mt-3 text-sm leading-relaxed">{skill.description}</p>}

      {used && (
        <div className="mt-4 space-y-3">
          {evidence.roles.length > 0 && (
            <div>
              <h4 className="theme-text-strong text-[11px] font-semibold uppercase tracking-wider">Used in roles</h4>
              <ul className="theme-text-muted mt-1 space-y-0.5 text-sm">
                {evidence.roles.map((r) => (
                  <li key={r.id}>
                    {r.position} · {r.company}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {evidence.projects.length > 0 && (
            <div>
              <h4 className="theme-text-strong text-[11px] font-semibold uppercase tracking-wider">Used in projects</h4>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {evidence.projects.map((p) => (
                  <li key={p.id} className="theme-chip rounded-full px-2.5 py-1 text-[11px]">
                    {p.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
