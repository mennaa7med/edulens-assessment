import { useState } from 'react'
import { Activity, ArrowUpRight, Bell, ChevronDown, CircleHelp, GraduationCap, Menu, Plus, RotateCcw, Sparkles } from 'lucide-react'
import { StudentProfileCard } from './components/StudentProfile'
import { LifeUpdateBox } from './components/LifeUpdate'
import { PlanComparison } from './components/PlanComparison'
import { initialPlan, initialStudent } from './data/studentData'
import { generateUpdatedPlan } from './utils/planGenerator'
import type { LearningStep, LifeUpdate, StudentProfile } from './types/student'
import './styles.css'

function App() {
  const [profile, setProfile] = useState<StudentProfile>(initialStudent)
  const [plan, setPlan] = useState<LearningStep[]>(initialPlan)
  const [previousPlan, setPreviousPlan] = useState<LearningStep[]>(initialPlan)
  const [hasUpdated, setHasUpdated] = useState(false)
  const [loading, setLoading] = useState(false)
  const [explanation, setExplanation] = useState('')
  const [showToast, setShowToast] = useState(false)


  function updatePlan(update: LifeUpdate) {
    if (loading) return
    setLoading(true)
    window.setTimeout(() => {
      const current = plan.filter((step) => step.status !== 'removed')
      const result = generateUpdatedPlan(current, update, profile)
      setPreviousPlan(current)
      setPlan(result.plan)
      setProfile((old) => ({ ...old, weeklyStudyHours: update.weeklyStudyHours, interests: result.interests, careerGoal: result.goal }))
      setExplanation(result.explanation)
      setHasUpdated(true)
      setLoading(false)
      setShowToast(true)
      window.setTimeout(() => setShowToast(false), 3200)
      window.setTimeout(() => document.getElementById('learning-plan')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    }, 850)
  }

  function togglePin(id: string) {
    setPlan((current) => current.map((step) => step.id === id ? { ...step, isPinned: !step.isPinned } : step))
  }

  function skipStep(id: string) {
    setPlan((current) => current.map((step) => step.id === id ? { ...step, isSkipped: true } : step))
  }

  function resetDemo() {
    setProfile(initialStudent)
    setPlan(initialPlan)
    setPreviousPlan(initialPlan)
    setHasUpdated(false)
    setExplanation('')
  }

  return <div className="app-shell">
    <header className="topbar"><div className="topbar-inner"><a href="#top" className="brand" aria-label="EduLens home"><span className="brand-mark"><GraduationCap size={21} /></span><span>edu<span>lens</span></span></a><nav className="main-nav" aria-label="Main navigation"><a className="nav-active" href="#learning-plan">My journey</a><a href="#profile">My profile</a></nav><div className="topbar-actions"><button type="button" className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><i /></button><div className="top-user"><span className="mini-avatar">AM</span><span>Alex</span><ChevronDown size={14} /></div><button className="mobile-menu" type="button" aria-label="Open menu"><Menu size={20} /></button></div></div></header>
    <main id="top" className="main-content">
      <div className="welcome-row"><div><div className="breadcrumb">MY LEARNING SPACE <span>/</span> OVERVIEW</div><h1>Your journey, <span>your pace.</span></h1><p className="welcome-copy">Small steps add up. Let’s make sure yours still take you where you want to go.</p></div><button className="reset-button" type="button" onClick={resetDemo}><RotateCcw size={14} /> Reset demo</button></div>
      <div className="journey-banner"><div className="banner-decoration"><span /><span /><span /></div><div className="banner-icon"><Activity size={21} /></div><div className="banner-text"><span>YOUR JOURNEY IS IN MOTION</span><strong>Life changes. Your learning plan can too.</strong><p>Update what’s happening in your world and get a clearer next step.</p></div><div className="banner-sparkle"><Sparkles size={24} /></div></div>
      <div className="dashboard-grid">
        <div className="left-column"><div id="profile"><StudentProfileCard profile={profile} /></div><LifeUpdateBox currentHours={profile.weeklyStudyHours} loading={loading} onUpdate={updatePlan} /></div>
        <div className="right-column"><PlanComparison before={previousPlan} after={plan} hours={profile.weeklyStudyHours} explanation={explanation} onPin={togglePin} onSkip={skipStep} hasUpdated={hasUpdated} /><div className="support-card"><div className="support-icon"><CircleHelp size={17} /></div><div><strong>Not sure what’s next?</strong><p>Your plan is a guide, not a rulebook. You can adjust it whenever you need.</p></div><button type="button" aria-label="Learn more"><ArrowUpRight size={16} /></button></div></div>
      </div>
      <footer className="page-footer"><span>© 2026 EduLens</span><span>Built for curious minds <span className="footer-heart">♥</span></span><a href="#top">Back to top <ArrowUpRight size={12} /></a></footer>
    </main>
    {showToast && <div className="toast" role="status"><span><Sparkles size={16} /></span><div><strong>Your plan is refreshed</strong><small>Your next steps are ready to explore.</small></div><button type="button" onClick={() => setShowToast(false)} aria-label="Dismiss notification">×</button></div>}
    <button type="button" className="floating-add" aria-label="Add a note" onClick={() => document.getElementById('update-note')?.focus()}><Plus size={20} /></button>
  </div>
}

export default App
