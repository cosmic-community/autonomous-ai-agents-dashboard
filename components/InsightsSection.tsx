import { getInsights } from '@/lib/cosmic'
import type { Insight } from '@/types'
import InsightCard from './InsightCard'

export default async function InsightsSection() {
  const insights = await getInsights() as Insight[];

  if (!insights || insights.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">💡 AI Insights</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {insights.map(insight => (
          <InsightCard key={insight.id} insight={insight} />
        ))}
      </div>
    </section>
  )
}