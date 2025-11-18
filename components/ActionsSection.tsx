import { getAgentActions } from '@/lib/cosmic'
import type { AgentAction } from '@/types'
import ActionCard from './ActionCard'

export default async function ActionsSection() {
  const actions = await getAgentActions() as AgentAction[];

  if (!actions || actions.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">⚡ Agent Actions</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {actions.map(action => (
          <ActionCard key={action.id} action={action} />
        ))}
      </div>
    </section>
  )
}