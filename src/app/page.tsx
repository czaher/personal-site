import Image from 'next/image'
import { Info } from 'lucide-react'
import { Nav } from '@/components/Nav'
import MLPipelineCanvas from '@/components/MLPipelineCanvasLoader'
import { loadContent } from '@/lib/content'
import type { ContentData, MLProjectData, MLPhase, ExperienceEntry } from '@/lib/defaultContent'

// Content is read from content/content.json at build time; the page is
// exported as static HTML.

const C = {
  type: 'var(--c-type)',
  accent: 'var(--c-accent)',
  t70: 'var(--c-t70)',
  t50: 'var(--c-t50)',
  t30: 'var(--c-t30)',
  t10: 'var(--c-t10)',
} as const

const F = "var(--font-manrope), 'Helvetica Neue', Helvetica, Arial, sans-serif"

// ── Shared primitives ──────────────────────────────────────────────────────────

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        display: 'inline-block',
        fontSize: '9pt',
        fontWeight: 500,
        color: C.t50,
        backgroundColor: C.t10,
        borderRadius: '3px',
        padding: '2px 8px',
      }}
    >
      {children}
    </span>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul
      style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      {items.map((item, i) => (
        <li
          key={i}
          style={{
            display: 'flex',
            gap: '10px',
            alignItems: 'flex-start',
            fontSize: '11pt',
            color: C.t70,
            lineHeight: 1.6,
          }}
        >
          <span
            style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              background: C.accent,
              flexShrink: 0,
              marginTop: '7px',
            }}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

// ── Role-specific visuals ──────────────────────────────────────────────────────

/** LCS Design System Specialist: editorial pull-stats, not metric cards */
function AuditBlock() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '28px',
        paddingTop: '4px',
      }}
    >
      <div>
        <div
          style={{
            fontSize: '9pt',
            color: C.t30,
            marginBottom: '4px',
            fontWeight: 500,
          }}
        >
          UI audit scope
        </div>
        <div
          style={{
            fontSize: '32pt',
            fontWeight: 800,
            color: C.type,
            letterSpacing: '-0.025em',
            lineHeight: 1.05,
          }}
        >
          550+ issues
        </div>
        <div style={{ fontSize: '11pt', color: C.t70, marginTop: '4px' }}>
          across 182 product features in Rent Manager Express
        </div>
      </div>
      <div>
        <div
          style={{
            fontSize: '9pt',
            color: C.t30,
            marginBottom: '4px',
            fontWeight: 500,
          }}
        >
          ML-powered audit pipeline
        </div>
        <div
          style={{
            fontSize: '32pt',
            fontWeight: 800,
            color: C.type,
            letterSpacing: '-0.025em',
            lineHeight: 1.05,
          }}
        >
          92% precision
        </div>
        <div style={{ fontSize: '11pt', color: C.t70, marginTop: '4px' }}>
          component identification on a trained subset, via YOLOv8 and
          OmniParser
        </div>
      </div>
      <div style={{ paddingTop: '4px', borderTop: `1px solid ${C.t10}` }}>
        <div
          style={{
            fontSize: '9pt',
            color: C.t50,
            lineHeight: 1.7,
            fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
          }}
        >
          YOLOv8 · OmniParser · Claude Code · Figma API · Figma Plugins
        </div>
      </div>
    </div>
  )
}

/** SupplyHive: client context as editorial note, not cards */
function ClientContext() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        paddingTop: '4px',
      }}
    >
      <div>
        <div
          style={{
            fontSize: '9pt',
            color: C.t30,
            marginBottom: '6px',
            fontWeight: 500,
          }}
        >
          Client context
        </div>
        <div
          style={{
            fontSize: '13pt',
            fontWeight: 700,
            color: C.type,
            lineHeight: 1.3,
            marginBottom: '6px',
          }}
        >
          Fortune 500
        </div>
        <div style={{ fontSize: '11pt', color: C.t70, lineHeight: 1.6 }}>
          Supplier performance management platform serving McDonald&apos;s and
          Meta, among others.
        </div>
      </div>
      <div style={{ paddingTop: '20px', borderTop: `1px solid ${C.t10}` }}>
        <div
          style={{
            fontSize: '9pt',
            color: C.t30,
            marginBottom: '10px',
            fontWeight: 500,
          }}
        >
          What I owned
        </div>
        {[
          'Requirements from C-suite stakeholders',
          'High-fidelity UI and component library',
          'Developer handoff and Agile ceremonies',
          'Marketing site and client email campaigns',
        ].map((item, i) => (
          <div
            key={i}
            style={{
              padding: '8px 0',
              borderBottom: i < 3 ? `1px solid ${C.t10}` : 'none',
              fontSize: '10.5pt',
              color: C.t70,
              lineHeight: 1.5,
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Refract Labs: role evolution arc */
function GrowthArc() {
  const stages = [
    {
      title: 'Frontend Dev',
      detail: 'Web apps for startup and enterprise clients',
    },
    { title: 'Project Lead', detail: 'Scrum, sprint planning, retrospectives' },
    {
      title: 'Product Engineer',
      detail: 'Requirements, wireframes, high-fidelity mockups',
    },
  ]
  return (
    <div style={{ paddingTop: '4px' }}>
      <div
        style={{
          fontSize: '9pt',
          color: C.t30,
          marginBottom: '20px',
          fontWeight: 500,
        }}
      >
        Role evolution as 4th hire
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {stages.map((stage, i) => (
          <div
            key={stage.title}
            style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}
          >
            {/* Timeline line */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flexShrink: 0,
                width: '20px',
              }}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: i === stages.length - 1 ? C.accent : C.t30,
                  flexShrink: 0,
                  marginTop: '4px',
                }}
              />
              {i < stages.length - 1 && (
                <div
                  style={{
                    width: '1px',
                    background: C.t10,
                    flex: 1,
                    minHeight: '28px',
                    marginTop: '4px',
                  }}
                />
              )}
            </div>
            {/* Content */}
            <div
              style={{ paddingBottom: i < stages.length - 1 ? '20px' : '0' }}
            >
              <div
                style={{
                  fontSize: '11pt',
                  fontWeight: 700,
                  color: C.type,
                  marginBottom: '2px',
                }}
              >
                {stage.title}
              </div>
              <div style={{ fontSize: '10pt', color: C.t50, lineHeight: 1.5 }}>
                {stage.detail}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── ML Project Section (inside DS Specialist) ─────────────────────────────────

function MLPhaseTimeline({ phases }: { phases: MLPhase[] }) {
  return (
    <div style={{ marginBottom: '40px' }}>
      <p
        style={{
          fontSize: '9pt',
          color: C.t30,
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          margin: '0 0 14px 0',
        }}
      >
        Timeline
      </p>
      <div className='ml-phase-timeline'>
        {phases.map((phase) => (
          <div
            key={phase.label}
            className='ml-phase-card'
            style={{
              backgroundColor: C.t10,
              borderRadius: '8px',
              padding: '0 0 14px 0',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '3px',
                backgroundColor: phase.isFuture ? C.accent : C.t30,
                marginBottom: '12px',
                borderRadius: '8px 8px 0 0',
              }}
            />
            <div style={{ padding: '0 12px' }}>
              <div
                style={{
                  fontSize: '10pt',
                  fontWeight: 700,
                  color: C.type,
                  marginBottom: '2px',
                }}
              >
                {phase.label}
              </div>
              <div
                style={{
                  fontSize: '8.5pt',
                  color: phase.isFuture ? C.accent : C.t50,
                  fontWeight: phase.isFuture ? 500 : 400,
                  marginBottom: '10px',
                  lineHeight: 1.3,
                }}
              >
                {phase.sub}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {phase.items.map((item, j) => (
                  <div
                    key={j}
                    style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}
                  >
                    <span
                      style={{
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        background: phase.isFuture ? C.accent : C.t30,
                        flexShrink: 0,
                        marginTop: '5px',
                      }}
                    />
                    <span style={{ fontSize: '8.5pt', color: C.t70, lineHeight: 1.45 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MLProjectSection({
  mlProject,
  pipeline,
}: {
  mlProject: MLProjectData
  pipeline: ContentData['pipeline']
}) {
  return (
    <div
      style={{
        paddingTop: '36px',
        borderTop: `1px solid ${C.t10}`,
        marginTop: '8px',
      }}
    >
      <div style={{ marginBottom: '28px' }}>
        <span
          style={{
            fontSize: '9pt',
            color: C.t30,
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          Project
        </span>
        <h3
          style={{
            fontSize: '15pt',
            fontWeight: 700,
            color: C.type,
            letterSpacing: '-0.015em',
            margin: '4px 0 8px 0',
          }}
        >
          {mlProject.title}
        </h3>
        <p
          style={{
            fontSize: '11pt',
            color: C.t70,
            lineHeight: 1.6,
            margin: '0 0 14px 0',
            maxWidth: '600px',
          }}
        >
          {mlProject.description}
        </p>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {mlProject.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
      <MLPhaseTimeline phases={mlProject.phases} />
      <div style={{ marginBottom: '8px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            margin: '0 0 12px 0',
          }}
        >
          <p
            style={{
              fontSize: '9pt',
              color: C.t30,
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              margin: 0,
            }}
          >
            Pipeline
          </p>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 9px',
              borderRadius: '999px',
              background: C.t10,
              color: C.t50,
            }}
          >
            <Info size={12} strokeWidth={2} aria-hidden style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '8.5pt', lineHeight: 1.3 }}>
              Drag to pan around and click on nodes for more details
            </span>
          </span>
        </div>
        <MLPipelineCanvas pipeline={pipeline} />
      </div>
    </div>
  )
}

// ── ExperienceSection ──────────────────────────────────────────────────────────

function ExperienceSection({
  id,
  role,
  company,
  period,
  logo,
  logoShape = 'circle',
  isLast,
  tags,
  summary,
  bullets,
  visual,
  extra,
}: {
  id?: string
  role: string
  company: string
  period: string
  logo: string
  logoShape?: 'circle' | 'rounded'
  isLast?: boolean
  tags?: string[]
  summary?: string
  bullets?: string[]
  visual?: React.ReactNode
  extra?: React.ReactNode
}) {
  const hasVisual = !!visual

  return (
    <div id={id} className='experience-section'>
      {!isLast && (
        <div
          className='experience-divider'
          style={{ backgroundColor: C.t10 }}
        />
      )}
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '36px' }}>
          <p
            style={{
              fontSize: '10pt',
              color: C.t50,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              margin: '0 0 8px 0',
            }}
          >
            {period}
          </p>
          <h2
            style={{
              fontSize: '26pt',
              fontWeight: 700,
              color: C.type,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              margin: '0 0 10px 0',
            }}
          >
            {role}
          </h2>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: tags?.length ? '14px' : '0',
            }}
          >
            <Image
              src={logo}
              alt={company}
              width={28}
              height={28}
              style={{
                borderRadius: logoShape === 'circle' ? '50%' : '5px',
                objectFit: 'contain',
                flexShrink: 0,
              }}
            />
            <div style={{ fontSize: '14pt', color: C.accent, fontWeight: 500 }}>
              {company}
            </div>
          </div>
          {tags && tags.length > 0 && (
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className={hasVisual ? 'experience-body--has-visual' : undefined}>
          <div>
            {summary && (
              <p
                style={{
                  fontSize: '11pt',
                  color: C.t70,
                  lineHeight: 1.65,
                  margin: '0 0 20px 0',
                }}
              >
                {summary}
              </p>
            )}
            {bullets && <BulletList items={bullets} />}
          </div>
          {visual && <div>{visual}</div>}
        </div>
        {extra && <div style={{ marginTop: '48px' }}>{extra}</div>}
      </div>
    </div>
  )
}

// ── Visual/extra component registry ───────────────────────────────────────────

function getVisual(key: string | undefined): React.ReactNode {
  if (key === 'auditBlock')    return <AuditBlock />
  if (key === 'clientContext') return <ClientContext />
  if (key === 'growthArc')     return <GrowthArc />
  return undefined
}

function getExtra(
  key: string | undefined,
  mlProject: MLProjectData,
  pipeline: ContentData['pipeline']
): React.ReactNode {
  if (key === 'mlProject') return <MLProjectSection mlProject={mlProject} pipeline={pipeline} />
  return undefined
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  const content = loadContent()
  const { hero, experience, mlProject, pipeline } = content

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--c-bg)',
        fontFamily: F,
        color: C.type,
      }}
    >
      <a href='#main-content' className='skip-link'>
        Skip to main content
      </a>
      <Nav />

      <main id='main-content' className='page-content'>
        {/* ── Hero ───────────────────────────────────────────────── */}
        <section
          id='home'
          aria-labelledby='page-heading'
          style={{ padding: '120px 48px 100px' }}
        >
          <div
            style={{
              maxWidth: '960px',
              margin: '0 auto',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '80px',
            }}
          >
            <div style={{ flex: 1 }}>
              <h1
                id='page-heading'
                style={{
                  fontFamily: "'Momo Signature', cursive",
                  fontSize: '52pt',
                  fontWeight: 'normal',
                  color: C.type,
                  lineHeight: 1.1,
                  margin: '0 0 28px 0',
                }}
              >
                {hero.greeting}
              </h1>
              <p
                style={{
                  fontSize: '17pt',
                  color: C.t70,
                  lineHeight: 1.45,
                  fontWeight: 400,
                  marginBottom: '44px',
                }}
              >
                {hero.intro}
              </p>
            </div>

            <div className='hero-frame'>
              <Image
                src='/paper-mask-blush.png'
                alt='Photo of Corey Zaher'
                width={2000}
                height={2000}
                priority
                className='hero-img hero-img-light'
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
              <Image
                src='/paper-mask-blue.png'
                alt=''
                aria-hidden
                width={2000}
                height={2000}
                className='hero-img hero-img-dark'
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
          </div>
        </section>

        {/* ── Experience ─────────────────────────────────────────── */}
        <section
          aria-label='Experience'
          style={{ borderTop: `1px solid ${C.t10}` }}
        >
          {experience.map((exp: ExperienceEntry, i: number) => (
            <ExperienceSection
              key={exp.id ?? i}
              {...exp}
              isLast={i === experience.length - 1}
              visual={getVisual(exp.visualKey)}
              extra={getExtra(exp.extraKey, mlProject, pipeline)}
            />
          ))}
        </section>
      </main>
    </div>
  )
}
