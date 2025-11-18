interface AgentCardProps {
  name: string;
  type: string;
  icon: string;
  color: string;
}

export default function AgentCard({ name, type, icon, color }: AgentCardProps) {
  return (
    <div className="card-gradient rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center text-2xl`}>
          {icon}
        </div>
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{name}</h3>
      <div className="flex items-center gap-2 text-sm text-green-600">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span>Active</span>
      </div>
    </div>
  )
}