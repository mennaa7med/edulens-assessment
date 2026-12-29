import { ArrowUpRight, BookOpen, Clock3, Compass, Target, Sparkles } from 'lucide-react'
import type { StudentProfile } from '../types/student'

interface Props { profile: StudentProfile }

export function StudentProfileCard({ profile }: Props) {
  return (
    <section className="panel profile-panel">
      <div className="section-heading"><div><span className="eyebrow">YOUR STARTING POINT</span><h2>Student profile</h2></div><span className="live-dot" aria-label="Profile active" /></div>
      <div className="student-identity">
        <div className="avatar">{profile.initials}</div>
        <div><h3>{profile.name}</h3><p>{profile.role}</p></div>
        <span className="profile-arrow"><ArrowUpRight size={17} /></span>
      </div>
      <div className="profile-metrics">
        <div className="metric"><span className="metric-icon purple"><Target size={16} /></span><div><span className="metric-label">CAREER GOAL</span><strong>{profile.careerGoal}</strong></div></div>
        <div className="metric"><span className="metric-icon green"><Clock3 size={16} /></span><div><span className="metric-label">WEEKLY STUDY TIME</span><strong>{profile.weeklyStudyHours} hours</strong></div></div>
      </div>
      <div className="profile-block"><div className="block-title"><BookOpen size={15} /><span>Current skills</span></div><div className="chips">{profile.skills.map((skill) => <span className="chip" key={skill}>{skill}</span>)}</div></div>
      <div className="profile-block"><div className="block-title"><Compass size={15} /><span>Interests</span></div><div className="chips">{profile.interests.map((interest) => <span className="chip interest-chip" key={interest}>{interest}</span>)}</div></div>
      <div className="profile-footnote"><Sparkles size={14} /> Your plan is shaped around your skills, interests, and goals.</div>
    </section>
  )
}
