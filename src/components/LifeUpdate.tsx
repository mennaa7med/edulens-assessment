import { useState } from 'react'
import { ArrowRight, Clock3, Lightbulb, MessageSquareText, Sparkles } from 'lucide-react'
import type { LifeUpdate, ScenarioId } from '../types/student'

interface Props { currentHours: number; loading: boolean; onUpdate: (update: LifeUpdate) => void }
const scenarios: { id: ScenarioId; title: string; description: string; icon: string }[] = [
  { id: 'less-time', title: 'Less time to study', description: 'My weekly schedule got busier.', icon: '◷' },
  { id: 'robotics', title: 'A new interest', description: 'I want to explore robotics.', icon: '✳' },
  { id: 'career-change', title: 'A new direction', description: 'I am rethinking my career goal.', icon: '↗' },
]

export function LifeUpdateBox({ currentHours, loading, onUpdate }: Props) {
  const [scenario, setScenario] = useState<ScenarioId | null>(null)
  const [note, setNote] = useState('')
  const [hours, setHours] = useState(currentHours)
  const [error, setError] = useState('')

  function submit() {
    if (!scenario && !note.trim()) { setError('Choose a scenario or add a short note to continue.'); return }
    if (!Number.isFinite(hours) || hours < 1 || hours > 40) { setError('Choose between 1 and 40 study hours per week.'); return }
    setError('')
    onUpdate({ scenario: scenario ?? 'custom', note: note.trim(), weeklyStudyHours: hours })
  }

  return (
    <section className="panel update-panel">
      <div className="section-heading"><div><span className="eyebrow">LIFE HAPPENS. PLANS ADAPT.</span><h2>What’s changed?</h2></div><span className="sparkle-bubble"><Sparkles size={18} /></span></div>
      <p className="section-copy">A new interest, a busier week, or a different goal? Tell us what’s going on.</p>
      <div className="scenario-list" role="group" aria-label="Choose what changed">
        {scenarios.map((item) => <button type="button" key={item.id} className={`scenario-option ${scenario === item.id ? 'selected' : ''}`} onClick={() => { setScenario(scenario === item.id ? null : item.id); setError('') }} aria-pressed={scenario === item.id}>
          <span className="scenario-icon">{item.icon}</span><span className="scenario-text"><strong>{item.title}</strong><small>{item.description}</small></span><span className="scenario-radio" />
        </button>)}
      </div>
      <label className="field-label" htmlFor="update-note"><MessageSquareText size={15} /> Add a little context <span>OPTIONAL</span></label>
      <textarea id="update-note" rows={2} value={note} onChange={(event) => { setNote(event.target.value); setError('') }} placeholder="e.g. I have started getting curious about building small robots…" />
      <div className="hours-header"><label className="field-label" htmlFor="study-hours"><Clock3 size={15} /> Weekly study time</label><strong>{hours} <span>hrs / week</span></strong></div>
      <input id="study-hours" className="hours-slider" type="range" min="1" max="30" value={hours} onChange={(event) => setHours(Number(event.target.value))} style={{ background: `linear-gradient(to right, #7469e9 0%, #7469e9 ${((hours - 1) / 29) * 100}%, #e9eaf3 ${((hours - 1) / 29) * 100}%, #e9eaf3 100%)` }} />
      <div className="range-labels"><span>1 hour</span><span>30 hours</span></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="primary-button" type="button" onClick={submit} disabled={loading}>
        {loading ? <><span className="spinner" /> Updating your plan…</> : <>Update my learning plan <ArrowRight size={17} /></>}
      </button>
      <div className="privacy-note"><Lightbulb size={14} /> Your journey is personal. You stay in control of every step.</div>
    </section>
  )
}
