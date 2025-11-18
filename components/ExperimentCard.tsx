import type { Experiment } from '@/types'

interface ExperimentCardProps {
  experiment: Experiment;
}

export default function ExperimentCard({ experiment }: ExperimentCardProps) {
  const status = experiment.metadata.experiment_status;
  
  const statusColors = {
    'draft': 'bg-gray-100 text-gray-800',
    'running': 'bg-blue-100 text-blue-800',
    'completed': 'bg-green-100 text-green-800',
    'stopped': 'bg-red-100 text-red-800',
  };

  return (
    <div className="card-gradient rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-2">{experiment.metadata.experiment_name}</h3>
          <p className="text-sm text-gray-600">{experiment.metadata.running_agent.value}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status.key as keyof typeof statusColors]}`}>
          {status.value}
        </span>
      </div>

      <div className="mb-4 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm font-medium text-blue-900 mb-2">Hypothesis</p>
        <p className="text-sm text-blue-800 line-clamp-3">{experiment.metadata.hypothesis}</p>
      </div>

      {experiment.metadata.winner && (
        <div className="mb-4 p-4 bg-green-50 rounded-lg">
          <p className="text-sm font-medium text-green-900 mb-1">Winner</p>
          <p className="text-sm text-green-800">{experiment.metadata.winner}</p>
          {experiment.metadata.experiment_confidence_level && (
            <p className="text-xs text-green-700 mt-2">
              Confidence: {experiment.metadata.experiment_confidence_level}
            </p>
          )}
        </div>
      )}

      {experiment.metadata.impact && (
        <div className="mb-4 p-4 bg-purple-50 rounded-lg">
          <p className="text-sm font-medium text-purple-900 mb-1">Business Impact</p>
          <p className="text-sm text-purple-800">{experiment.metadata.impact}</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-600">Start Date</p>
          <p className="font-medium">{new Date(experiment.metadata.start_date).toLocaleDateString()}</p>
        </div>
        {experiment.metadata.end_date && (
          <div>
            <p className="text-gray-600">End Date</p>
            <p className="font-medium">{new Date(experiment.metadata.end_date).toLocaleDateString()}</p>
          </div>
        )}
      </div>

      {experiment.metadata.sample_size && (
        <p className="text-xs text-gray-600 mt-4">
          Sample Size: {experiment.metadata.sample_size.toLocaleString()}
        </p>
      )}
    </div>
  )
}