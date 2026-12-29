import type { LearningStep, StudentProfile } from '../types/student'

export const initialStudent: StudentProfile = {
  name: 'Alex Morgan',
  initials: 'AM',
  role: 'Curious learner · Level 2',
  skills: ['HTML & CSS', 'JavaScript', 'Problem solving'],
  interests: ['Web development', 'Creative coding'],
  careerGoal: 'Frontend Developer',
  weeklyStudyHours: 15,
}

export const initialPlan: LearningStep[] = [
  { id: 'react', title: 'Build with React', description: 'Learn components, props, state, and the patterns behind interactive interfaces.', category: 'Frontend', estimatedHours: 5, isPinned: false, isSkipped: false, status: 'unchanged' },
  { id: 'typescript', title: 'Add TypeScript to your toolkit', description: 'Make your JavaScript projects safer with types, interfaces, and generics.', category: 'Frontend', estimatedHours: 4, isPinned: false, isSkipped: false, status: 'unchanged' },
  { id: 'portfolio', title: 'Ship a portfolio project', description: 'Bring your skills together in a small, polished project you can share.', category: 'Project', estimatedHours: 6, isPinned: false, isSkipped: false, status: 'unchanged' },
]
