import { getExperiments } from '@/lib/cosmic'
import type { Experiment } from '@/types'
import ExperimentCard from './ExperimentCard'

export default async function ExperimentsSection() {
  const experiments = await getExperiments() as Experiment[];

  if (!experiments || experiments.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">🧪 Experiments</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {experiments.map(experiment => (
          <ExperimentCard key={experiment.id} experiment={experiment} />
        ))}
      </div>
    </section>
  )
}