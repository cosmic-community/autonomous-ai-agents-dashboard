import Header from '@/components/Header'
import AgentCard from '@/components/AgentCard'
import GoalsSection from '@/components/GoalsSection'
import MetricsSection from '@/components/MetricsSection'
import ExperimentsSection from '@/components/ExperimentsSection'
import InsightsSection from '@/components/InsightsSection'
import ActionsSection from '@/components/ActionsSection'

export default async function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Agent Cards */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">🤖 Active AI Agents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            <AgentCard 
              name="Revenue Optimization"
              type="revenue_optimization"
              icon="💰"
              color="bg-green-500"
            />
            <AgentCard 
              name="Customer Acquisition"
              type="customer_acquisition"
              icon="🎯"
              color="bg-blue-500"
            />
            <AgentCard 
              name="Customer Retention"
              type="customer_retention"
              icon="🤝"
              color="bg-purple-500"
            />
            <AgentCard 
              name="Operational Efficiency"
              type="operational_efficiency"
              icon="⚡"
              color="bg-yellow-500"
            />
            <AgentCard 
              name="Market Intelligence"
              type="market_intelligence"
              icon="📊"
              color="bg-pink-500"
            />
          </div>
        </section>

        {/* Business Goals */}
        <GoalsSection />

        {/* Performance Metrics */}
        <MetricsSection />

        {/* Experiments */}
        <ExperimentsSection />

        {/* Insights */}
        <InsightsSection />

        {/* Agent Actions */}
        <ActionsSection />
      </div>
    </main>
  )
}