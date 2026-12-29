import { ArrowRight, CheckCircle2, Clock3, GitCompareArrows, Sparkles } from 'lucide-react'
import type { LearningStep } from '../types/student'
import { LearningStepCard } from './LearningStep'

interface Props { before: LearningStep[]; after: LearningStep[]; hours: number; explanation: string; onPin: (id: string) => void; onSkip: (id: string) => void; hasUpdated: boolean }

export function PlanComparison({ before, after, hours, explanation, onPin, onSkip, hasUpdated }: Props) {
  const activeAfter = after.filter((step) => step.status !== 'removed' && !step.isSkipped)
  const removed = after.filter((step) => step.status === 'removed')
  const totalHours = activeAfter.reduce((sum, step) => sum + step.estimatedHours, 0)
  return <section className="panel plan-panel" id="learning-plan">
    <div className="section-heading plan-heading"><div><span className="eyebrow">YOUR NEXT MILESTONES</span><h2>{hasUpdated ? 'Your plan, reimagined' : 'Your learning plan'}</h2></div><span className="plan-count">{activeAfter.length} steps</span></div>
    {!hasUpdated ? <div className="initial-plan-note"><span className="initial-icon"><Sparkles size={17} /></span><div><strong>A path built around you</strong><p>These are your next three suggested steps. Share a life update to see how your journey adapts.</p></div></div> : <div className="update-summary"><div className="summary-icon"><CheckCircle2 size={17} /></div><div><strong>Your plan has been updated</strong><p>{explanation}</p></div></div>}
    {hasUpdated && <div className="comparison-label"><span>BEFORE</span><span className="comparison-line"><ArrowRight size={14} /></span><span>AFTER</span></div>}
    <div className={hasUpdated ? 'comparison-grid' : ''}>
      {hasUpdated && <div className="before-column"><div className="column-heading"><span>Previous plan</span><span className="column-caption">Your starting point</span></div>{before.filter((step) => !step.isSkipped).map((step) => <LearningStepCard key={step.id} step={{ ...step, status: after.some((next) => next.id === step.id && next.status !== 'removed' && !next.isSkipped) ? 'unchanged' : 'removed' }} readOnly />)}</div>}
      <div className="after-column"><div className="column-heading"><span>{hasUpdated ? 'Updated plan' : 'Up next'}</span><span className="column-caption">{hours} hours available / week</span></div>
        {activeAfter.length ? activeAfter.map((step) => <LearningStepCard key={step.id} step={step} onPin={onPin} onSkip={onSkip} />) : <div className="empty-plan"><Sparkles size={20} /><strong>Your next steps will appear here</strong><span>Choose a life update to build a plan.</span></div>}
        {removed.length > 0 && <div className="removed-note"><span className="removed-dot" /> {removed.length} previous {removed.length === 1 ? 'step was' : 'steps were'} replaced in this update.</div>}
      </div>
    </div>
    <div className={`time-budget ${totalHours > hours ? 'budget-warning' : ''}`}><div className="budget-copy"><Clock3 size={15} /><span>Estimated weekly commitment</span></div><strong>{totalHours} <small>/ {hours} hrs</small></strong><div className="budget-track"><span style={{ width: `${Math.min((totalHours / hours) * 100, 100)}%` }} /></div>{totalHours > hours && <p>Your pinned steps exceed the available time. Unpin or skip a step to make room.</p>}{totalHours <= hours && <p><CheckCircle2 size={13} /> Your plan fits your available study time.</p>}</div>
    {!hasUpdated && <div className="plan-tip"><GitCompareArrows size={15} /> Your plan can change as your life does. Try a scenario above.</div>}
  </section>
}
