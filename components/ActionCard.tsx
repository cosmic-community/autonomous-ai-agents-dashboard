import type { AgentAction } from '@/types'

interface ActionCardProps {
  action: AgentAction;
}

export default function ActionCard({ action }: ActionCardProps) {
  const status = action.metadata.action_status;
  const priority = action.metadata.priority;

  const statusColors = {
    'planned': 'bg-gray-100 text-gray-800',
    'in_progress': 'bg-blue-100 text-blue-800',
    'completed': 'bg-green-100 text-green-800',
    'blocked': 'bg-red-100 text-red-800',
    'cancelled': 'bg-gray-100 text-gray-800',
  };

  const priorityColors = {
    'critical': 'bg-red-500',
    'high': 'bg-orange-500',
    'medium': 'bg-yellow-500',
    'low': 'bg-gray-500',
  };

  return (
    <div className="card-gradient rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-2">{action.metadata.action_title}</h3>
          <p className="text-sm text-gray-600">{action.metadata.agent.value}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status.key as keyof typeof statusColors]}`}>
          {status.value}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className={`w-2 h-2 ${priorityColors[priority.key as keyof typeof priorityColors]} rounded-full`}></div>
        <span className="text-xs text-gray-600">{priority.value} Priority</span>
        <span className="text-xs text-gray-400">•</span>
        <span className="text-xs text-gray-600">{action.metadata.action_type.value}</span>
      </div>

      <p className="text-sm text-gray-700 mb-4 line-clamp-3">
        {action.metadata.description}
      </p>

      {action.metadata.confidence_score && (
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-600">Confidence</span>
            <span className="font-medium">{action.metadata.confidence_score}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1">
            <div 
              className="bg-blue-500 h-1 rounded-full"
              style={{ width: `${action.metadata.confidence_score}%` }}
            ></div>
          </div>
        </div>
      )}

      <div className="space-y-2 text-xs">
        {action.metadata.expected_impact && (
          <div>
            <span className="text-gray-600">Expected Impact: </span>
            <span className="font-medium text-blue-600">{action.metadata.expected_impact}</span>
          </div>
        )}
        {action.metadata.actual_impact && (
          <div>
            <span className="text-gray-600">Actual Impact: </span>
            <span className="font-medium text-green-600">{action.metadata.actual_impact}</span>
          </div>
        )}
      </div>

      {action.metadata.started_date && (
        <p className="text-xs text-gray-500 mt-4">
          Started: {new Date(action.metadata.started_date).toLocaleDateString()}
        </p>
      )}
    </div>
  )
}