import { Users, Globe, Phone, Building2 } from 'lucide-react'

function StatsCards({ stats }) {
  const cards = [
    {
      title: 'Total Leads',
      value: stats.total_leads,
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Without Website',
      value: stats.without_website,
      icon: Globe,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      subtitle: `${Math.round((stats.without_website / stats.total_leads) * 100)}% of total`
    },
    {
      title: 'With Phone',
      value: stats.with_phone,
      icon: Phone,
      color: 'bg-amber-500',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600'
    },
    {
      title: 'Industries',
      value: stats.industries.length,
      icon: Building2,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">{card.title}</p>
              <p className="text-3xl font-bold text-slate-900 mt-1">{card.value}</p>
              {card.subtitle && (
                <p className="text-xs text-slate-400 mt-1">{card.subtitle}</p>
              )}
            </div>
            <div className={`${card.bgColor} p-3 rounded-lg`}>
              <card.icon className={`w-6 h-6 ${card.textColor}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards
