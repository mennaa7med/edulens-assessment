export type StepStatus = 'new' | 'modified' | 'unchanged' | 'removed'

export interface LearningStep {
  id: string
  title: string
  description: string
  category: string
  estimatedHours: number
  isPinned: boolean
  isSkipped: boolean
  status: StepStatus
  changeReason?: string
}

export interface StudentProfile {
  name: string
  initials: string
  role: string
  skills: string[]
  interests: string[]
  careerGoal: string
  weeklyStudyHours: number
}

export type ScenarioId = 'less-time' | 'robotics' | 'career-change'

export interface LifeUpdate {
  scenario: ScenarioId | 'custom'
  note: string
  weeklyStudyHours: number
}
