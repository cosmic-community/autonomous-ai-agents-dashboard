import type { Insight } from '@/types'

interface InsightCardProps {
  insight: Insight;
}

export default function InsightCard({ insight }: InsightCardProps) {
  const confidence = insight.metadata.confidence_level;
  const status = insight.metadata.insight_status;

  const confidenceColors = {
    'high': 'bg-green-100 text-green-800',
    'medium': 'bg-yellow-100 text-yellow-800',
    'low': 'bg-gray-100 text-gray-800',
  };

  const statusColors = {
    'new': 'bg-blue-100 text-blue-800',
    'under_review': 'bg-yellow-100 text-yellow-800',
    'actioned': 'bg-green-100 text-green-800',
    'monitored': 'bg-purple-100 text-purple-800',
    'dismissed': 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="card-gradient rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-2">{insight.metadata.insight_title}</h3>
          <p className="text-sm text-gray-600">{insight.metadata.source_agent.value}</p>
        </div>
        <div className="flex flex-col gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${confidenceColors[confidence.key as keyof typeof confidenceColors]}`}>
            {confidence.value}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status.key as keyof typeof statusColors]}`}>
            {status.value}
          </span>
        </div>
      </div>

      <div className="mb-4 p-4 bg-blue-50 rounded-lg">
        <div 
          className="prose prose-sm max-w-none text-blue-900"
          dangerouslySetInnerHTML={{ 
            __html: insight.metadata.description.split('\n').slice(0, 5).join('\n')
          }}
        />
      </div>

      {insight.metadata.potential_impact && (
        <div className="mb-4 p-4 bg-purple-50 rounded-lg">
          <p className="text-sm font-medium text-purple-900 mb-1">Potential Impact</p>
          <p className="text-sm text-purple-800">{insight.metadata.potential_impact}</p>
        </div>
      )}

      {insight.metadata.priority_score && (
        <div className="flex items-center gap-2 mb-4">
          <p className="text-sm text-gray-600">Priority Score:</p>
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-purple-500 h-2 rounded-full"
              style={{ width: `${insight.metadata.priority_score}%` }}
            ></div>
          </div>
          <span className="text-sm font-medium">{insight.metadata.priority_score}/100</span>
        </div>
      )}

      {insight.metadata.recommended_actions && insight.metadata.recommended_actions.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs font-medium text-gray-600 mb-2">Recommended Actions</p>
          <ul className="space-y-2">
            {insight.metadata.recommended_actions.slice(0, 2).map((action, idx) => (
              <li key={idx} className="text-xs text-gray-700">
                • {action.action}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}