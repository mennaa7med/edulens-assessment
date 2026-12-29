import { Bookmark, BookmarkCheck, Check, Clock3, SkipForward, Sparkles } from 'lucide-react'
import type { LearningStep } from '../types/student'

interface Props { step: LearningStep; onPin?: (id: string) => void; onSkip?: (id: string) => void; readOnly?: boolean }
const statusLabel = { new: 'New', modified: 'Updated', unchanged: 'On track', removed: 'Replaced' }

export function LearningStepCard({ step, onPin, onSkip, readOnly = false }: Props) {
  return <article className={`step-card ${step.status === 'new' ? 'step-new' : ''} ${step.status === 'removed' ? 'step-removed' : ''}`}>
    <div className="step-topline"><span className="step-category">{step.category}</span><span className={`status-pill status-${step.status}`}>{step.status === 'new' && <Sparkles size={11} />}{statusLabel[step.status]}</span></div>
    <h3>{step.title}</h3><p className="step-description">{step.description}</p>
    {step.changeReason && step.status !== 'unchanged' && <div className="reason-line"><span className="reason-icon"><Sparkles size={12} /></span>{step.changeReason}</div>}
    <div className="step-footer"><span className="step-time"><Clock3 size={13} /> {step.estimatedHours} hrs / week</span>
      {!readOnly && step.status !== 'removed' && <div className="step-actions"><button type="button" className={`icon-action ${step.isPinned ? 'is-pinned' : ''}`} onClick={() => onPin?.(step.id)} aria-label={step.isPinned ? 'Unpin step' : 'Pin step'} title={step.isPinned ? 'Unpin step' : 'Keep this step'}>{step.isPinned ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}<span>{step.isPinned ? 'Pinned' : 'Pin'}</span></button><button type="button" className="icon-action skip-action" onClick={() => onSkip?.(step.id)} aria-label="Skip this suggestion" title="Skip this suggestion"><SkipForward size={15} /><span>Skip</span></button></div>}
      {readOnly && step.status === 'unchanged' && <span className="unchanged-check"><Check size={14} /> Kept</span>}
    </div>
  </article>
}
