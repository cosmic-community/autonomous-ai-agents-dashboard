import { getPerformanceMetrics } from '@/lib/cosmic'
import type { PerformanceMetric } from '@/types'
import MetricCard from './MetricCard'

export default async function MetricsSection() {
  const metrics = await getPerformanceMetrics() as PerformanceMetric[];

  if (!metrics || metrics.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">📈 Performance Metrics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map(metric => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>
    </section>
  )
}