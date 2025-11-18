import { getBusinessGoals } from '@/lib/cosmic'
import type { BusinessGoal } from '@/types'
import GoalCard from './GoalCard'

export default async function GoalsSection() {
  const goals = await getBusinessGoals() as BusinessGoal[];

  if (!goals || goals.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">🎯 Business Goals</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {goals.map(goal => (
          <GoalCard key={goal.id} goal={goal} />
        ))}
      </div>
    </section>
  )
}