import type { PerformanceMetric } from '@/types'

interface MetricCardProps {
  metric: PerformanceMetric;
}

export default function MetricCard({ metric }: MetricCardProps) {
  const trend = metric.metadata.trend_direction;
  const change = metric.metadata.change_percentage;

  const trendIcons = {
    'up': '↗',
    'down': '↘',
    'stable': '→',
  };

  const trendColors = {
    'up': 'text-green-600',
    'down': 'text-red-600',
    'stable': 'text-gray-600',
  };

  return (
    <div className="card-gradient rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-1">{metric.metadata.metric_name}</p>
        <div className="flex items-baseline gap-2">
          <p className="text-3xl font-bold text-gray-900">{metric.metadata.metric_current_value}</p>
          {change && (
            <span className={`text-sm font-medium ${change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {change}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span className={`text-2xl ${trendColors[trend.key as keyof typeof trendColors]}`}>
          {trendIcons[trend.key as keyof typeof trendIcons]}
        </span>
        <span className="text-sm text-gray-600">{trend.value}</span>
      </div>

      {metric.metadata.previous_value && (
        <p className="text-xs text-gray-500 mb-4">
          Previous: {metric.metadata.previous_value}
        </p>
      )}

      {metric.metadata.measuring_agent && (
        <div className="pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-600">
            Measured by: {metric.metadata.measuring_agent.value}
          </p>
        </div>
      )}

      {metric.metadata.agent_analysis && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-700 line-clamp-3">
            {metric.metadata.agent_analysis}
          </p>
        </div>
      )}
    </div>
  )
}