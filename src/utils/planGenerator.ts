import type { LearningStep, LifeUpdate, StudentProfile } from '../types/student'

const makeStep = (step: Omit<LearningStep, 'isPinned' | 'isSkipped' | 'status'>): LearningStep => ({
  ...step, isPinned: false, isSkipped: false, status: 'new',
})

function getSuggestedSteps(update: LifeUpdate): LearningStep[] {
  const note = update.note.toLowerCase()
  const robotics = update.scenario === 'robotics' || /robot|hardware|arduino|electronics/.test(note)
  const careerChange = update.scenario === 'career-change' || /career|change my goal|data|design|product/.test(note)

  if (robotics) return [
    makeStep({ id: 'python', title: 'Learn Python foundations', description: 'Build confidence with variables, conditions, loops, and small scripts.', category: 'Programming', estimatedHours: 3, changeReason: 'Python is a practical starting point for exploring robotics.' }),
    makeStep({ id: 'robotics', title: 'Explore robotics fundamentals', description: 'Understand sensors, motors, inputs, and how simple robots respond to the world.', category: 'New interest', estimatedHours: 3, changeReason: 'Added to connect your learning plan to your new interest in robotics.' }),
    makeStep({ id: 'robot-project', title: 'Try a mini sensor project', description: 'Plan a tiny hands-on project and document what you learn.', category: 'Project', estimatedHours: 4, changeReason: 'A small project helps you test this interest in practice.' }),
  ]

  if (careerChange) return [
    makeStep({ id: 'career-map', title: 'Explore your new career path', description: 'Compare the skills, roles, and beginner projects used in your target field.', category: 'Career discovery', estimatedHours: 2, changeReason: 'Added because your career direction may have changed.' }),
    makeStep({ id: 'skill-gap', title: 'Build one foundation skill', description: 'Choose one high-value beginner skill from your new career path.', category: 'Core skill', estimatedHours: 4, changeReason: 'Prioritizes a focused foundation before taking on advanced topics.' }),
    makeStep({ id: 'proof-work', title: 'Create a small proof of work', description: 'Make a compact project that helps you test the new direction.', category: 'Project', estimatedHours: 4, changeReason: 'A small project lets you validate your interest with practical work.' }),
  ]

  return [
    makeStep({ id: 'react-core', title: 'Strengthen React fundamentals', description: 'Focus on components, props, state, and simple reusable patterns.', category: 'Frontend', estimatedHours: 3, changeReason: 'A shorter, focused scope fits your reduced weekly availability.' }),
    makeStep({ id: 'typescript-lite', title: 'Practice TypeScript essentials', description: 'Use basic types and interfaces in a small React feature.', category: 'Frontend', estimatedHours: 2, changeReason: 'Keeps progress moving without overloading your schedule.' }),
    makeStep({ id: 'mini-build', title: 'Finish one small interface', description: 'Build and polish one responsive page from start to finish.', category: 'Project', estimatedHours: 3, changeReason: 'Replaces a larger portfolio commitment with a realistic weekly goal.' }),
  ]
}

export function generateUpdatedPlan(
  currentPlan: LearningStep[],
  update: LifeUpdate,
  profile: StudentProfile,
): { plan: LearningStep[]; interests: string[]; goal: string; explanation: string } {
  const suggestions = getSuggestedSteps(update)
  const pinned = currentPlan.filter((step) => step.isPinned && !step.isSkipped)
  const skippedIds = new Set(currentPlan.filter((step) => step.isSkipped).map((step) => step.id))
  const available = suggestions.filter((step) => !skippedIds.has(step.id))

  // Pinned steps are kept first. Fill the remaining slots with relevant suggestions.
  const merged = [...pinned, ...available.filter((step) => !pinned.some((pin) => pin.id === step.id))].slice(0, 3)
  const hours = merged.reduce((total, step) => total + step.estimatedHours, 0)
  const plan = merged.map((step) => {
    const previous = currentPlan.find((old) => old.id === step.id)
    if (previous) return { ...previous, status: 'unchanged' as const, changeReason: undefined }
    return step
  })

  // Mark existing items that were not carried into the new plan as removed for comparison.
  const removed = currentPlan.filter((old) => !plan.some((step) => step.id === old.id) && !old.isSkipped)
  const interests = update.scenario === 'robotics' || /robot|arduino/.test(update.note.toLowerCase())
    ? ['Robotics', 'Web development']
    : profile.interests
  const goal = update.scenario === 'career-change' ? 'Explore a new career direction' : profile.careerGoal
  const explanation = hours > update.weeklyStudyHours
    ? `Your pinned learning step is protected. The current plan totals ${hours} hours, above your ${update.weeklyStudyHours}-hour availability, so you may want to unpin or skip a step.`
    : `Your plan now fits your ${update.weeklyStudyHours} available weekly hours and reflects the change you shared.`

  return { plan: [...plan, ...removed.map((step) => ({ ...step, status: 'removed' as const, changeReason: 'Replaced to better match your updated situation.' }))], interests, goal, explanation }
}
