import type { BusinessGoal } from '@/types'

interface GoalCardProps {
  goal: BusinessGoal;
}

export default function GoalCard({ goal }: GoalCardProps) {
  const progress = goal.metadata.progress_percentage || 0;
  const status = goal.metadata.status;
  const priority = goal.metadata.priority;

  const statusColors = {
    'on_track': 'bg-green-100 text-green-800',
    'at_risk': 'bg-yellow-100 text-yellow-800',
    'blocked': 'bg-red-100 text-red-800',
    'achieved': 'bg-blue-100 text-blue-800',
    'missed': 'bg-gray-100 text-gray-800',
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
          <h3 className="font-semibold text-gray-900 mb-2">{goal.metadata.goal_title}</h3>
          <p className="text-sm text-gray-600">{goal.metadata.owner_agent.value}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status.key as keyof typeof statusColors]}`}>
          {status.value}
        </span>
      </div>

      {/* Priority Indicator */}
      <div className="flex items-center gap-2 mb-4">
        <div className={`w-2 h-2 ${priorityColors[priority.key as keyof typeof priorityColors]} rounded-full`}></div>
        <span className="text-xs text-gray-600">{priority.value} Priority</span>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">Progress</span>
          <span className="font-semibold text-gray-900">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Metrics */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Baseline:</span>
          <span className="font-medium">{goal.metadata.baseline_value}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Current:</span>
          <span className="font-medium text-blue-600">{goal.metadata.current_value}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Target:</span>
          <span className="font-medium">{goal.metadata.target_value}</span>
        </div>
      </div>

      {/* Key Results */}
      {goal.metadata.key_results && goal.metadata.key_results.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs font-medium text-gray-600 mb-2">Key Results</p>
          <div className="space-y-2">
            {goal.metadata.key_results.map((kr, idx) => (
              <div key={idx} className="text-xs">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700">{kr.kr}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-1">
                    <div 
                      className="bg-green-500 h-1 rounded-full"
                      style={{ 
                        width: `${typeof kr.current === 'string' ? 50 : (Number(kr.current) / Number(kr.target)) * 100}%` 
                      }}
                    ></div>
                  </div>
                  <span className="text-gray-600">{kr.current}/{kr.target}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}